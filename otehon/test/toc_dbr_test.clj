(ns itonami.otehon.toc-dbr-test
  "TOC DBR admission & kotoba/itonami/self_org.kotoba parity tests for
  itonami.otehon.turn."
  (:require [clojure.test :refer [deftest is testing run-tests]]
            [itonami.otehon.turn :as turn]))

(def valid-prof
  {:name "muse-dev"
   :runtime "itonami"
   :present ["SOUL.md" "config.yaml" "itonami.edn"]
   :config {"model" {"provider" "murakumo" "default" "murakumo/free"}
            "providers" {"murakumo" {"base_url" "https://api.murakumo.cloud/v1"}}}
   :manifest {:itonami/schema "cloud.itonami.profile.v1"
              :profile/id "muse-dev"
              :runtime {:engine :itonami-agent :scheduler :itonami}
              :placement {:mode :local :order [:local] :inference-rail :murakumo}
              :inference {:rails [:murakumo]
                          :authorities ["api.murakumo.cloud"]
                          :deny-hosts ["openrouter.ai"]}
              :state {}
              :bundle {:cid "bafkreihdwdcefgh4dqkjv67uzcmw7ojee6xedzdetojuzjevtenxquvyku" :files 2}
              :capabilities []
              :cron? false
              :authority {:default-decision :autonomous :source :yakuwari}}
   :yakuwari nil
   :jobs []
   :problems []})

(deftest self-org-kotoba-parity
  (testing "wake-reason mirrors kotoba/itonami/self_org.kotoba"
    (is (= "wake/go" (turn/wake-reason false 1000 5 3 0 1)))
    (is (= "wake/stopped" (turn/wake-reason true 1000 5 3 0 1)))
    (is (= "wake/stopped" (turn/wake-reason true 0 0 0 9 1)))
    (is (= "wake/lease-lapsed" (turn/wake-reason false 0 5 3 0 1)))
    (is (= "wake/over-budget" (turn/wake-reason false 1000 0 3 0 1)))
    (is (= "wake/busy" (turn/wake-reason false 1000 5 3 1 1)))
    (is (= "wake/go" (turn/wake-reason false 1000 5 3 1 2)))
    (is (= "wake/busy" (turn/wake-reason false 1000 5 3 1 0)))
    (is (= "wake/idle" (turn/wake-reason false 1000 5 0 0 1)))
    (is (= "wake/invalid" (turn/wake-reason false 1000 5 3 -1 1)))
    (is (turn/wake? "wake/go"))
    (is (not (turn/wake? "wake/busy"))))
  (testing "next-after enforces 'no receipt, no progress'"
    (is (= "next/complete" (turn/next-after "done" true 0 3)))
    (is (= "next/continue" (turn/next-after "progress" true 0 3)))
    (is (= "next/retry" (turn/next-after "done" false 1 3)))
    (is (= "next/retry" (turn/next-after "progress" false 2 3)))
    (is (= "next/escalate" (turn/next-after "progress" false 3 3)))
    (is (= "next/escalate" (turn/next-after "blocked" true 0 3)))
    (is (= 4 (turn/next-state "next/complete")))
    (is (= 3 (turn/next-state "next/continue")))
    (is (= 3 (turn/next-state "next/retry")))
    (is (= 2 (turn/next-state "next/escalate")))
    (is (= -1 (turn/next-state "next/other"))))
  (testing "backoff-ms and staffing-reason mirror self_org.kotoba"
    (is (= 0 (turn/backoff-ms 0 1000 60000)))
    (is (= 1000 (turn/backoff-ms 1 1000 60000)))
    (is (= 4000 (turn/backoff-ms 3 1000 60000)))
    (is (= 60000 (turn/backoff-ms 7 1000 60000)))
    (is (= "staff/add" (turn/staffing-reason 3 0 5 0 0 0 2)))
    (is (= "staff/hold" (turn/staffing-reason 10 2 5 0 0 0 2)))
    (is (= "staff/retire" (turn/staffing-reason 0 2 5 86400000 86400000 0 2)))
    (is (= "staff/limit" (turn/staffing-reason 11 2 5 0 0 2 2)))))

(deftest turn-gate-backward-compat-and-dbr-guards
  (testing "omitted :toc-dbr and :scope preserves exact baseline turn-gate output"
    (let [r (turn/turn-gate valid-prof "Hello" {})]
      (is (= :ok (:status r)))
      (is (not (contains? r :toc-dbr)))
      (is (= 1 (count (:exec r))))))
  (testing "admitted when DBR open, WIP below limit, scope ok, buffer green"
    (let [r (turn/turn-gate valid-prof "Implement slice 1"
                            {:toc-dbr {:rope-release-open true
                                       :active-wip 1
                                       :wip-limit 3
                                       :approval-buffer-zone "green"}
                             :scope {:scope-ok? true :scope-score 4.0 :max-scope-score 10.0 :done-means "tests green"}})]
      (is (= :ok (:status r)))
      (is (= "toc/admitted" (get-in r [:toc-dbr :reason])))
      (is (= 1 (count (:exec r))))))
  (testing "rope closed -> :held fail-closed without :exec"
    (let [r (turn/turn-gate valid-prof "Work"
                            {:toc-dbr {:rope-release-open false :active-wip 0 :wip-limit 3}})]
      (is (= :held (:status r)))
      (is (= "toc/rope-closed" (:reason r)))
      (is (nil? (:exec r)))))
  (testing "active-wip >= wip-limit -> :held wake/busy"
    (let [r (turn/turn-gate valid-prof "Work"
                            {:toc-dbr {:rope-release-open true :active-wip 3 :wip-limit 3}})]
      (is (= :held (:status r)))
      (is (= "wake/busy" (:reason r)))
      (is (nil? (:exec r)))))
  (testing "scope-ok? false or oversized scope-score -> :refused WORKER_SCOPE_TOO_LARGE"
    (let [r1 (turn/turn-gate valid-prof "Huge work" {:toc-dbr {:scope-ok? false}})
          r2 (turn/turn-gate valid-prof "Huge work" {:scope {:scope-score 15 :max-scope-score 10}})]
      (is (= :refused (:status r1)))
      (is (= "toc/worker-scope-too-large" (:reason r1)))
      (is (= :refused (:status r2)))
      (is (= "WORKER_SCOPE_TOO_LARGE" (get-in r2 [:toc-dbr :code])))))
  (testing "approval-buffer-zone red -> :held, blocked -> :refused"
    (let [r-red (turn/turn-gate valid-prof "Work" {:toc-dbr {:approval-buffer-zone "red"}})
          r-blk (turn/turn-gate valid-prof "Work" {:toc-dbr {:approval-buffer-zone "blocked"}})]
      (is (= :held (:status r-red)))
      (is (= "toc/approval-buffer-red" (:reason r-red)))
      (is (= :refused (:status r-blk)))
      (is (= "toc/approval-buffer-blocked" (:reason r-blk)))))
  (testing "prior turn without receipt hitting max attempts escalates and holds admission"
    (let [r (turn/turn-gate valid-prof "Retry"
                            {:toc-dbr {:prior-turn {:outcome "done" :has-receipt? false
                                                    :attempts 3 :max-attempts 3}}})]
      (is (= :held (:status r)))
      (is (= "toc/prior-turn-escalated" (:reason r)))
      (is (= "next/escalate" (get-in r [:toc-dbr :prior-next]))))))

(let [res (run-tests 'itonami.otehon.toc-dbr-test)]
  (when (pos? (+ (:fail res) (:error res)))
    (System/exit 1)))
