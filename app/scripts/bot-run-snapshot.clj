;; Build an awai.bot-fleet.v1 catalog and an itonami.autonomy-snapshot.v1
;; snapshot for the Itonami app's Autonomy view from bot run receipts
;; (cloud-itonami/itonami ontology/bot-run.mts).
;;
;;   bb -cp src scripts/bot-run-snapshot.clj CATALOG.json SNAPSHOT.json RECEIPT-ROOT...
;;
;; RECEIPT-ROOTs are scanned recursively for `*.json` files below a `runs`
;; directory (on the host: ~/.local/state/itonami-bot-run). Nothing outside
;; the ROOTs is read. Reads only; writes CATALOG.json and SNAPSHOT.json. The
;; output holds bot ids, job ids, run times, outcomes and token counts — no
;; inputs, results or secrets. It is private operational data: keep it out of
;; the repository.
(require '[cheshire.core :as json]
         '[clojure.java.io :as io]
         '[clojure.string :as str]
         '[itonami.app.botruns :as botruns])

(let [[catalog-out snapshot-out & roots] *command-line-args*]
  (when-not (and catalog-out snapshot-out (seq roots))
    (binding [*out* *err*] (println "usage: CATALOG.json SNAPSHOT.json RECEIPT-ROOT..."))
    (System/exit 64))
  (let [files (for [r roots
                    f (file-seq (io/file r))
                    :when (and (.isFile f) (str/ends-with? (.getName f) ".json")
                               (str/includes? (str (.getPath f)) "/runs/"))]
                f)
        receipts (vec (for [f files] (try (json/parse-string (slurp f)) (catch Exception _ nil))))
        {:keys [catalog snapshot unread]} (botruns/build-fleet receipts (str (java.time.Instant/now)))]
    (spit catalog-out (json/generate-string catalog))
    (spit snapshot-out (json/generate-string snapshot))
    (println (format "%d receipts, %d unread, %d bots, observed %s -> %s %s"
                     (count receipts) unread (count (get snapshot "bots"))
                     (get snapshot "observedAt") catalog-out snapshot-out))))
