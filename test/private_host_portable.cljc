;; Both address checks, the agent's and Otehon's, on one shared list of hosts:
;;
;;     bb -cp otehon/src test/private_host_portable.cljc
;;     KBB_NO_STDLIB=1 kbb --backend sci --config /dev/null --classpath src:otehon/src test/private_host_portable.cljc
;;
;; Otehon's check runs on both, the agent's on Node only.
(ns private-host-portable
  (:require [clojure.string :as str]
            [itonami.otehon.webguard :as otehon]
            #?@(:clj [[cheshire.core :as json]]
                :cljs [["node:fs" :as fs] ["node:http" :as http] ["node:net" :as net]
                       [itonami.agent.webguard :as agent] [promesa.core :as p]])))

(def hosts
  #?(:clj (json/parse-string (slurp "test/fixtures/private-hosts.json") true)
     :cljs (js->clj (js/JSON.parse (fs/readFileSync "test/fixtures/private-hosts.json" "utf8")) :keywordize-keys true)))

(defn- addresses
  "The hosts that are addresses, spelled as the URL parser spells them. A name is
  judged by the address it leads to, when the connection is made."
  [hosts]
  #?(:clj (keep #(second (re-matches #"\[?([0-9a-f.:]*[.:][0-9a-f.:]*)\]?" %)) hosts)
     :cljs (filter #(pos? (net/isIP %))
                   (map #(str/replace (.-hostname (js/URL. (str "https://" % "/"))) #"^\[|\]$" "") hosts))))

(def failures (atom 0))
(defn- check! [label ok?] (when-not ok? (swap! failures inc) (println "FAIL" label)))

(defn- kind [address] (if (str/includes? address ":") 6 4))
(def checks
  {"otehon" #(otehon/blocked-address? (kind %) %)
   #?@(:cljs ["agent" agent/blocked-address?])})

;; Both also refuse the addresses set aside for documentation, which lead nowhere.
(def documentation #{"2001:db8::1"})

(doseq [[label blocked?] checks]
  (doseq [a (concat (addresses (concat (:private hosts) (:translated hosts))) documentation)]
    (check! (str label " goes to " a) (true? (boolean (blocked? a)))))
  (doseq [a (remove documentation (addresses (:public hosts)))]
    (check! (str label " refuses " a) (false? (boolean (blocked? a))))))
;; `0x7f.1` and `2130706433` are addresses to the URL parser only.
(doseq [[k n] {:private #?(:clj 19 :cljs 21) :translated 6 :public 8}]
  (check! (str "addresses in the list: " k) (= n (count (addresses (get hosts k))))))

(defn- finish! []
  (println (if (zero? @failures) "private-host: ok" (str "private-host: " @failures " failed")))
  #?(:clj (System/exit (min 1 @failures)) :cljs (js/process.exit (min 1 @failures))))

;; Each new address of a redirect is asked about too.
#?(:clj (finish!)
   :cljs
   (let [target (atom nil)
         server (.createServer http (fn [_ res] (.writeHead res 302 #js {:location @target}) (.end res)))]
     (.listen server 0 "127.0.0.1"
       (fn []
         (let [start (str "http://127.0.0.1:" (.-port (.address server)) "/")]
           (-> (p/loop [left ["http://[2002:7f00:1::]/" "http://[64:ff9b::a00:1]/" "http://10.1.2.3/"]]
                 (when-let [to (first left)]
                   (reset! target to)
                   (p/let [answer (-> (agent/fetch-text start {:public-override #{"127.0.0.1"}})
                                      (p/then (constantly :fetched))
                                      (p/catch #(:denied (ex-data %))))]
                     (check! (str "agent follows a redirect to " to) (= :private-address answer))
                     (p/recur (rest left)))))
               (p/then finish!)
               (p/catch (fn [e] (println "FAIL" (ex-message e)) (js/process.exit 1)))))))))
