(ns itonami.app.botruns-test
  "Bot run receipts into the Autonomy view's catalog and snapshot.
  Fixtures are synthetic receipts in the shape of ontology/bot-run.mts."
  (:require [clojure.test :refer [deftest is testing]]
            [itonami.app.botruns :as b]
            [itonami.app.autonomy :as a]))

(defn- run [bot at & {:as more}]
  (merge {"runId" (str bot "." at) "botId" bot "jobId" "watch" "host" "gad"
          "role" "read public sources" "startedAt" at "finishedAt" at
          "outcome" "completed" "tokens" 100
          "input" {"readAt" at}}
         more))

(def now "2026-12-25T05:00:00Z")
(def hour-ms 3600000)

(deftest real-shape-into-existing-files
  (let [{:keys [catalog snapshot unread]}
        (b/build-fleet [(run "awai-arb" "2026-12-25T03:10:51.055Z")
                        (run "awai-arb" "2026-12-25T04:10:51.000Z" "outcome" "failed" "tokens" 50)
                        (run "machi-hub" "2026-12-25T02:00:00Z")]
                       now)
        org (a/org-from catalog)
        act (a/activity-from snapshot)
        arb (get-in act [:bots "profile:awai-arb"])]
    (is (zero? unread))
    (is (nil? (:error org)))
    (is (nil? (:error act)))
    (is (= ["fleet" "host:gad"] (map :id (:circles org))))
    (is (= #{"profile:awai-arb" "profile:machi-hub"} (set (map :id (:bots org)))))
    (is (= 2 (:runs arb)))
    (is (= 1 (:measured arb)))
    (is (= {"calls" 2 "inputTokens" 150} (:usage arb)))
    (is (= "2026-12-25T04:10:51.000Z" (:read-at arb)))
    (is (= {"completed" 1 "failed" 1} (:outcomes arb)))
    (is (= "2026-12-25T04:10:51.000Z" (get snapshot "observedAt")))
    (testing "the existing status rule decides the state"
      (let [bot (first (filter #(= "profile:awai-arb" (:id %)) (:bots org)))]
        (is (= :active (:state (a/bot-status bot act [] (+ (:last-at arb) hour-ms)))))))))

(deftest negative-controls
  (testing "receipts without a bot id or a valid finish time are unread, not guessed"
    (let [{:keys [snapshot unread]}
          (b/build-fleet [(dissoc (run "x" "2026-12-25T03:00:00Z") "botId")
                          (run "y" "2026-12-25 03:00")
                          {"schema" "something-else"}
                          "not a map"]
                         now)]
      (is (= 4 unread))
      (is (= {} (get snapshot "bots")))
      (is (nil? (get snapshot "observedAt")))))
  (testing "a token count missing on one run means usage is not measured"
    (let [{:keys [snapshot]} (b/build-fleet [(run "z" "2026-12-25T03:00:00Z")
                                             (dissoc (run "z" "2026-12-25T04:00:00Z") "tokens")]
                                            now)]
      (is (nil? (get-in snapshot ["bots" "profile:z" "usage"])))))
  (testing "no input read time means readAt stays empty"
    (let [{:keys [snapshot]} (b/build-fleet [(dissoc (run "w" "2026-12-25T03:00:00Z") "input")] now)]
      (is (nil? (get-in snapshot ["bots" "profile:w" "readAt"]))))))
