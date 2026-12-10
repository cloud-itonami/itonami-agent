(ns itonami.otehon.turn
  "One ad-hoc turn (`-z`): the toolset gate, without running anything.

  The same gates a cron dry-run applies, for a prompt with no job: the
  profile must be an itonami profile and check-clean, the resolved inference
  target must pass the itonami.edn :inference verdict, every named
  capability must be :autonomous for the turn to proceed (:voice-required /
  :approval-required hold it for the owner, :blocked refuses it), and the
  toolsets are the cron-deny rules with an empty job (messaging and clarify
  need a user; cronjob stays off unless the profile allows agent
  scheduling).

  Pure: the caller hands in the loaded profile. No prompt is sent, no model
  is called, nothing is written. The host runs the gated turn."
  (:require [clojure.string :as str]
            [itonami.otehon.io :as hio]
            [itonami.otehon.profile :as profile]
            [itonami.otehon.rail :as rail]
            [itonami.otehon.yakuwari :as yakuwari]
            [itonami.otehon.cron :as cron]))

(defn- refuse [reason & [more]]
  (merge {:status :refused :reason reason} more))

;; ---------------------------------------------------------------------------
;; Self-org & TOC DBR admission semantics
;; Mirrors kotoba/itonami/self_org.kotoba (wake-reason, next-after "no receipt,
;; no progress", next-state, backoff-ms, staffing-reason) in portable .cljc
;; (Basilisp / Babashka / nbb).

(defn wake-reason
  "Mirrors kotoba/itonami/self_org.kotoba `wake-reason`."
  [stopped lease-left-ms budget-left takeable in-flight wip-limit]
  (cond
    stopped "wake/stopped"
    (<= lease-left-ms 0) "wake/lease-lapsed"
    (<= budget-left 0) "wake/over-budget"
    (or (< takeable 0) (< in-flight 0) (< wip-limit 0)) "wake/invalid"
    (>= in-flight (if (< wip-limit 1) 1 wip-limit)) "wake/busy"
    (<= takeable 0) "wake/idle"
    :else "wake/go"))

(defn wake? [reason]
  (= reason "wake/go"))

(defn- failed-next [attempts max-attempts]
  (if (and (>= attempts 0) (> max-attempts 0) (< attempts max-attempts))
    "next/retry"
    "next/escalate"))

(defn next-after
  "Mirrors kotoba/itonami/self_org.kotoba `next-after`: 'no receipt, no
  progress' — claiming done or progress without a receipt counts as a failed
  attempt."
  [outcome has-receipt? attempts max-attempts]
  (cond
    (or (< attempts 0) (<= max-attempts 0)) "next/escalate"
    (= outcome "done") (if has-receipt? "next/complete" (failed-next attempts max-attempts))
    (= outcome "progress") (if has-receipt? "next/continue" (failed-next attempts max-attempts))
    (= outcome "failed") (failed-next attempts max-attempts)
    :else "next/escalate"))

(defn next-state
  "Mirrors kotoba/itonami/self_org.kotoba `next-state`."
  [nxt]
  (cond
    (= nxt "next/complete") 4
    (= nxt "next/continue") 3
    (= nxt "next/retry") 3
    (= nxt "next/escalate") 2
    :else -1))

(defn backoff-ms
  "Mirrors kotoba/itonami/self_org.kotoba `backoff-ms`: base * 2^(n-1), capped."
  [attempts base-ms cap-ms]
  (cond
    (<= attempts 0) 0
    (or (<= base-ms 0) (<= cap-ms 0)) 0
    :else
    (loop [ms base-ms k attempts]
      (cond
        (>= ms cap-ms) cap-ms
        (<= k 1) ms
        (> ms (quot cap-ms 2)) cap-ms
        :else (recur (* ms 2) (dec k))))))

(defn staffing-reason
  "Mirrors kotoba/itonami/self_org.kotoba `staffing-reason`."
  [takeable workers high-per-worker longest-idle-ms retire-after-ms changes-today daily-limit]
  (cond
    (or (< takeable 0) (< workers 0) (< high-per-worker 0)
        (< longest-idle-ms 0) (< retire-after-ms 0)
        (< changes-today 0) (< daily-limit 0)) "staff/invalid"
    (>= changes-today daily-limit) "staff/limit"
    (and (> takeable 0) (= workers 0)) "staff/add"
    (and (> takeable 0) (> workers 0)
         (>= (quot (- takeable 1) workers) (if (< high-per-worker 1) 1 high-per-worker))) "staff/add"
    (and (<= takeable 0) (> workers 0) (> retire-after-ms 0)
         (>= longest-idle-ms retire-after-ms)) "staff/retire"
    :else "staff/hold"))

(defn- opt-get [m & ks]
  (reduce (fn [_ k] (if (contains? m k) (reduced (get m k)) nil)) nil ks))

(defn evaluate-scope-admission
  "Check worker scope ceiling (`scope-ok?`, `scope-score <= max-scope-score`,
  `estimated-touch-ms <= max-touch-ms`, `estimated-tokens <= max-tokens-per-run`,
  and non-empty `done-means` when required). Fails closed as :refused with
  required 2..10 bounded child split."
  [scope]
  (if-not (map? scope)
    {:ok? true}
    (let [explicit-ok (opt-get scope :scope-ok? :scopeOk "scopeOk" "scope_ok")
          score (opt-get scope :scope-score :scopeScore "scopeScore" "scope_score")
          max-score (or (opt-get scope :max-scope-score :maxScopeScore "maxScopeScore" "max_scope_score") 10.0)
          est-touch (opt-get scope :estimated-touch-ms :estimatedTouchMs "estimatedTouchMs" "estimated_touch_ms")
          max-touch (opt-get scope :max-touch-ms :maxTouchMs "maxTouchMs" "max_touch_ms")
          est-tokens (opt-get scope :estimated-tokens :estimatedTokens "estimatedTokens" "estimated_tokens")
          max-tokens (opt-get scope :max-tokens-per-run :maxTokensPerRun "maxTokensPerRun" "max_tokens_per_run")
          done-means (opt-get scope :done-means :doneMeans "doneMeans" "done_means")
          require-done? (true? (opt-get scope :require-done-means? :requireDoneMeans "requireDoneMeans" "require_done_means"))
          violations (cond-> []
                       (false? explicit-ok) (conj :scope-ok)
                       (and (number? score) (number? max-score) (pos? max-score) (> score max-score))
                       (conj :scope-score)
                       (and (number? est-touch) (number? max-touch) (pos? max-touch) (> est-touch max-touch))
                       (conj :max-touch-ms)
                       (and (number? est-tokens) (number? max-tokens) (pos? max-tokens) (> est-tokens max-tokens))
                       (conj :max-tokens-per-run)
                       (and require-done? (or (nil? done-means) (str/blank? (str done-means))))
                       (conj :done-means))]
      (if (empty? violations)
        {:ok? true}
        {:ok? false
         :status :refused
         :reason "toc/worker-scope-too-large"
         :code "WORKER_SCOPE_TOO_LARGE"
         :violations violations
         :required-split {:min-children 2 :max-children 10}}))))

(defn evaluate-toc-dbr
  "Evaluate TOC Drum-Buffer-Rope admission + self-org wake/receipt guards.
  Returns `{:status :ok|:held|:refused :reason ... :wake-reason ...}`."
  [toc-dbr scope]
  (let [dbr (if (map? toc-dbr) toc-dbr {})
        stopped? (boolean (opt-get dbr :stopped? :stopped "stopped"))
        lease-left-ms (let [v (opt-get dbr :lease-left-ms :leaseLeftMs "lease_left_ms")]
                        (if (number? v) v 1))
        budget-left (let [v (opt-get dbr :budget-left :budgetLeft "budget_left")]
                      (if (number? v) v 1))
        takeable (let [v (opt-get dbr :takeable "takeable")]
                   (if (number? v) v 1))
        active-wip (let [v (opt-get dbr :active-wip :activeWip :in-flight "active_wip" "activeWip")]
                     (if (number? v) v 0))
        wip-limit (let [v (opt-get dbr :wip-limit :wipLimit "wip_limit" "wipLimit")]
                    (if (number? v) v 1))
        w-reason (wake-reason stopped? lease-left-ms budget-left takeable active-wip wip-limit)
        rope-open-raw (opt-get dbr :rope-release-open :ropeReleaseOpen "rope_release_open" "ropeReleaseOpen")
        rope-open? (if (nil? rope-open-raw) true (true? rope-open-raw))
        zone-raw (opt-get dbr :approval-buffer-zone :approvalBufferZone "approval_buffer_zone" "approvalBufferZone")
        zone (when (some? zone-raw) (str/lower-case (if (keyword? zone-raw) (name zone-raw) (str zone-raw))))
        require-owner-yellow? (true? (opt-get dbr :require-owner-on-yellow? "require_owner_on_yellow"))
        prior (opt-get dbr :prior-turn :priorTurn "prior_turn")
        prior-next (when (map? prior)
                     (next-after (str (or (opt-get prior :outcome "outcome") ""))
                                 (boolean (opt-get prior :has-receipt? :hasReceipt "has_receipt" "hasReceipt"))
                                 (or (opt-get prior :attempts "attempts") 0)
                                 (or (opt-get prior :max-attempts :maxAttempts "max_attempts") 3)))
        prior-backoff (when (= "next/retry" prior-next)
                        (backoff-ms (or (opt-get prior :attempts "attempts") 1)
                                    (or (opt-get prior :base-backoff-ms "base_backoff_ms") 1000)
                                    (or (opt-get prior :cap-backoff-ms "cap_backoff_ms") 60000)))
        scope-in (or scope (opt-get dbr :scope "scope"))
        scope-from-dbr (when (contains? dbr :scope-ok?) {:scope-ok? (:scope-ok? dbr)})
        scope-res (evaluate-scope-admission (merge scope-from-dbr (when (map? scope-in) scope-in)))
        base-meta (cond-> {:wake-reason w-reason
                           :rope-release-open rope-open?
                           :active-wip active-wip
                           :wip-limit wip-limit
                           :approval-buffer-zone (or zone "green")}
                    prior-next (assoc :prior-next prior-next :prior-next-state (next-state prior-next))
                    prior-backoff (assoc :retry-backoff-ms prior-backoff))]
    (cond
      (not (wake? w-reason))
      (let [st (if (contains? #{"wake/stopped" "wake/lease-lapsed" "wake/invalid"} w-reason)
                 :refused
                 :held)]
        (assoc base-meta :status st :reason w-reason))

      (not rope-open?)
      (assoc base-meta :status :held :reason "toc/rope-closed")

      (>= active-wip (if (< wip-limit 1) 1 wip-limit))
      (assoc base-meta :status :held :reason "toc/wip-limit-reached")

      (not (:ok? scope-res))
      (merge base-meta (dissoc scope-res :ok?))

      (= prior-next "next/escalate")
      (assoc base-meta :status :held :reason "toc/prior-turn-escalated")

      (and zone (contains? #{"blocked" "refused"} zone))
      (assoc base-meta :status :refused :reason "toc/approval-buffer-blocked")

      (and zone (= zone "red"))
      (assoc base-meta :status :held :reason "toc/approval-buffer-red")

      (and zone (= zone "yellow") require-owner-yellow?)
      (assoc base-meta :status :held :reason "toc/approval-buffer-yellow")

      (and zone (not (contains? #{"green" "yellow"} zone)))
      (assoc base-meta :status :held :reason "toc/approval-buffer-invalid")

      :else
      (assoc base-meta :status :ok :reason "toc/admitted"))))

(defn turn-gate
  "Gate one turn of `prof` running `prompt`. opts :capabilities — the
  capabilities this turn would exercise, decided by yakuwari.edn. opts
  :toolsets / :tool-names override the requested sets (default
  [\"hermes-cli\"), :known-catalog is the host tool catalog enabling unknown
  detection, :platform names the turn platform (default \"cli\", the native
  -z value). Optional :toc-dbr and :scope enforce TOC DBR admission and
  worker scope ceiling fail-closed when supplied (100% backward-compatible
  when omitted). The :selection and :exec keys are the JUN-1020 turn-gate
  extension: tool selection and the host's inference step, as data."
  [prof prompt {:keys [capabilities toolsets tool-names known-catalog platform toc-dbr scope]}]
  (let [problems (profile/check prof)
        errs (profile/errors problems)
        {:keys [config manifest yakuwari]} prof
        platform (or platform "cli")
        requested (or (seq tool-names) (seq toolsets))
        selection (cron/select-toolsets
                   {:requested requested
                    :disabled (cron/execution-disabled config platform)
                    :known known-catalog
                    :platform platform})]
    (cond
      (not= "itonami" (:runtime prof))
      (refuse "rail/itonami-without-manifest" {:detail "a Hermes profile; itonami-agent runs itonami profiles only"})

      (seq errs) (refuse "profile/invalid" {:problems errs})

      (str/blank? (str prompt)) (refuse "turn/empty-prompt")

      (seq (:unknown selection))
      (refuse "toolset/unknown" {:unknown (:unknown selection)})

      :else
      (let [target (rail/resolve-job config {})
            verdict (rail/inference-verdict (:inference manifest) target)
            decisions (mapv #(yakuwari/decide yakuwari (:authority manifest) %) capabilities)
            worst (cond (some #(= :blocked (:decision %)) decisions) :blocked
                        (some #(not= :autonomous (:decision %)) decisions) :held
                        :else nil)
            dbr-eval (when (or (some? toc-dbr) (some? scope))
                       (evaluate-toc-dbr toc-dbr scope))
            base {:profile (:name prof)
                  :runtime (:runtime prof)
                  :prompt-chars (count (str prompt))
                  :inference (assoc target :verdict verdict)
                  :toolsets (cron/tool-sets-for config {})
                  :reasoning-effort (cron/effective-reasoning-effort config {})
                  :decisions decisions
                  :selection selection
                  :side-effects :none}]
        (cond
          (not= verdict "rail/ok") (merge base (refuse verdict))
          (= worst :blocked) (merge base (refuse "authority/blocked"))
          (= worst :held) (merge base {:status :held :reason "authority/needs-owner"})
          (and dbr-eval (= :refused (:status dbr-eval)))
          (merge base (refuse (:reason dbr-eval) {:toc-dbr dbr-eval}))
          (and dbr-eval (= :held (:status dbr-eval)))
          (merge base {:status :held :reason (:reason dbr-eval) :toc-dbr dbr-eval})
          :else (merge base (cond-> {:status :ok
                                     :exec [{:id "inference"
                                             :request (hio/inference-request
                                                       {:target (assoc target :verdict verdict)
                                                        :prompt prompt
                                                        :toolsets (:selected selection)
                                                        :reasoning-effort (cron/effective-reasoning-effort config {})
                                                        :decisions decisions})}]}
                              dbr-eval (assoc :toc-dbr dbr-eval))))))))
