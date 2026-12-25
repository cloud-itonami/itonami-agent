(ns itonami.app.botruns
  "Bot run receipts (`ontology/bot-run.mts` of cloud-itonami/itonami, one
  JSON file per run under `~/.local/state/itonami-bot-run/<bot>/runs/` on the
  host) into the Autonomy view's existing files: an `awai.bot-fleet.v1`
  catalog and an `itonami.autonomy-snapshot.v1` snapshot.

  Only what a receipt states is used. A receipt without a bot id or a valid
  finish time is counted as unread, never guessed. A bot whose receipts do
  not all carry a token count has no usage (the view says \"not measured\").
  Each bot carries `readAt`: the newest time one of its runs read its input."
  (:require [clojure.string :as str]
            [itonami.app.devbots :as devbots]))

(def hour 3600000)

(defn- receipt
  "One parsed receipt map to a run, or nil when it is not a bot run receipt."
  [r]
  (when (map? r)
    (let [bot (get r "botId")
          at (devbots/parse-instant-ms (get r "finishedAt"))]
      (when (and (string? bot) (not (str/blank? bot)) at)
        {:bot bot
         :job (get r "jobId")
         :host (get r "host")
         :role (get r "role")
         :at at
         :started (devbots/parse-instant-ms (get r "startedAt"))
         :outcome (get r "outcome")
         :tokens (let [t (get r "tokens")] (when (and (number? t) (>= t 0)) t))
         :read-at (let [s (get-in r ["input" "readAt"])]
                    (when (devbots/parse-instant-ms s) s))}))))

(defn- newest-iso [xs]
  (when (seq xs) (last (sort-by devbots/parse-instant-ms xs))))

(defn build-fleet
  "receipts: parsed JSON maps. generated-at: ISO string. Returns
  {:catalog … :snapshot … :unread n}."
  [receipts generated-at]
  (let [runs (keep receipt receipts)
        unread (- (count receipts) (count runs))
        by-bot (into (sorted-map) (group-by :bot runs))
        hosts (sort (distinct (keep :host runs)))
        circle-of (fn [rs] (str "host:" (or (:host (last (sort-by :at rs))) "unknown")))
        catalog {"schema" "awai.bot-fleet.v1"
                 "organization"
                 {"circles" (into [{"id" "fleet" "name" "Fleet" "parent-id" nil}]
                                  (for [h (concat hosts (when (some #(nil? (:host %)) runs) ["unknown"]))]
                                    {"id" (str "host:" h) "name" h "parent-id" "fleet"}))
                  "bots" (vec (for [[bot rs] by-bot]
                                {"id" (str "profile:" bot) "name" bot
                                 "purpose" (:role (last (sort-by :at rs)))
                                 "circle-ids" [(circle-of rs)]
                                 "schedule" {"state" "observed-runs"
                                             "jobs" (vec (for [j (sort (distinct (keep :job rs)))]
                                                           {"id" j "enabled" true}))}}))}}
        snapshot {"schema" "itonami.autonomy-snapshot.v1"
                  "generatedAt" generated-at
                  "observedAt" (when (seq runs)
                                 (devbots/format-instant-ms (apply max (map :at runs))))
                  "unreadReceipts" unread
                  "hourly" (vec (sort-by first (map (fn [[h n]] [h n])
                                                    (frequencies (map #(* hour (quot (:at %) hour)) runs)))))
                  "bots" (into (sorted-map)
                               (for [[bot rs] by-bot
                                     :let [toks (map :tokens rs)]]
                                 [(str "profile:" bot)
                                  {"runs" (count rs)
                                   "measured" (count (filter #(= "completed" (:outcome %)) rs))
                                   "lastAt" (apply max (map :at rs))
                                   "issues" []
                                   "jobs" []
                                   "outcomes" (into (sorted-map) (frequencies (map #(or (:outcome %) "unknown") rs)))
                                   "readAt" (newest-iso (keep :read-at rs))
                                   "usage" (when (every? some? toks)
                                             {"calls" (count rs) "inputTokens" (reduce + toks)})}]))}]
    {:catalog catalog :snapshot snapshot :unread unread}))
