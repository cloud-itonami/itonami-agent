// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/itonami-agent :: system-one/loop.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/itonami-agent",
  "relativePath": "system-one/loop.edn",
  "sourceSha256": "b2906829fdbe3b22c9b09cdd171340c10862e34d8944a301cfa9c466793f3e40",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:06:27.462Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SystemOneLoopRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":args",
    "keyKind": "keyword",
    "localName": "args",
    "osdkProperty": "args",
    "occurrences": 4
  },
  {
    "ednKey": ":baseline",
    "keyKind": "keyword",
    "localName": "baseline",
    "osdkProperty": "baseline",
    "occurrences": 1
  },
  {
    "ednKey": ":calls",
    "keyKind": "keyword",
    "localName": "calls",
    "osdkProperty": "calls",
    "occurrences": 3
  },
  {
    "ednKey": ":candidate-limit",
    "keyKind": "keyword",
    "localName": "candidate-limit",
    "osdkProperty": "candidateLimit",
    "occurrences": 1
  },
  {
    "ednKey": ":cases",
    "keyKind": "keyword",
    "localName": "cases",
    "osdkProperty": "cases",
    "occurrences": 1
  },
  {
    "ednKey": ":check",
    "keyKind": "keyword",
    "localName": "check",
    "osdkProperty": "check",
    "occurrences": 1
  },
  {
    "ednKey": ":checks",
    "keyKind": "keyword",
    "localName": "checks",
    "osdkProperty": "checks",
    "occurrences": 1
  },
  {
    "ednKey": ":depends-on",
    "keyKind": "keyword",
    "localName": "depends-on",
    "osdkProperty": "dependsOn",
    "occurrences": 3
  },
  {
    "ednKey": ":functions",
    "keyKind": "keyword",
    "localName": "functions",
    "osdkProperty": "functions",
    "occurrences": 1
  },
  {
    "ednKey": ":goal",
    "keyKind": "keyword",
    "localName": "goal",
    "osdkProperty": "goal",
    "occurrences": 8
  },
  {
    "ednKey": ":id",
    "keyKind": "keyword",
    "localName": "id",
    "osdkProperty": "id",
    "occurrences": 13
  },
  {
    "ednKey": ":known",
    "keyKind": "keyword",
    "localName": "known",
    "osdkProperty": "known",
    "occurrences": 1
  },
  {
    "ednKey": ":literals",
    "keyKind": "keyword",
    "localName": "literals",
    "osdkProperty": "literals",
    "occurrences": 1
  },
  {
    "ednKey": ":max-decisions",
    "keyKind": "keyword",
    "localName": "max-decisions",
    "osdkProperty": "maxDecisions",
    "occurrences": 1
  },
  {
    "ednKey": ":max-depth",
    "keyKind": "keyword",
    "localName": "max-depth",
    "osdkProperty": "maxDepth",
    "occurrences": 1
  },
  {
    "ednKey": ":module-file",
    "keyKind": "keyword",
    "localName": "module-file",
    "osdkProperty": "moduleFile",
    "occurrences": 1
  },
  {
    "ednKey": ":name",
    "keyKind": "keyword",
    "localName": "name",
    "osdkProperty": "name",
    "occurrences": 10
  },
  {
    "ednKey": ":operations",
    "keyKind": "keyword",
    "localName": "operations",
    "osdkProperty": "operations",
    "occurrences": 3
  },
  {
    "ednKey": ":preserved-check",
    "keyKind": "keyword",
    "localName": "preserved-check",
    "osdkProperty": "preservedCheck",
    "occurrences": 1
  },
  {
    "ednKey": ":program",
    "keyKind": "keyword",
    "localName": "program",
    "osdkProperty": "program",
    "occurrences": 1
  },
  {
    "ednKey": ":returns",
    "keyKind": "keyword",
    "localName": "returns",
    "osdkProperty": "returns",
    "occurrences": 4
  },
  {
    "ednKey": ":stage",
    "keyKind": "keyword",
    "localName": "stage",
    "osdkProperty": "stage",
    "occurrences": 4
  },
  {
    "ednKey": ":stages",
    "keyKind": "keyword",
    "localName": "stages",
    "osdkProperty": "stages",
    "occurrences": 1
  },
  {
    "ednKey": ":title",
    "keyKind": "keyword",
    "localName": "title",
    "osdkProperty": "title",
    "occurrences": 1
  },
  {
    "ednKey": ":type",
    "keyKind": "keyword",
    "localName": "type",
    "osdkProperty": "type",
    "occurrences": 15
  },
  {
    "ednKey": ":value",
    "keyKind": "keyword",
    "localName": "value",
    "osdkProperty": "value",
    "occurrences": 5
  },
  {
    "ednKey": ":wrong",
    "keyKind": "keyword",
    "localName": "wrong",
    "osdkProperty": "wrong",
    "occurrences": 1
  },
  {
    "ednKey": "budget-exhausted",
    "keyKind": "string",
    "localName": "budget-exhausted",
    "osdkProperty": "budgetExhausted",
    "occurrences": 3
  },
  {
    "ednKey": "may-continue",
    "keyKind": "string",
    "localName": "may-continue",
    "osdkProperty": "mayContinue",
    "occurrences": 3
  },
  {
    "ednKey": "turn-allowed",
    "keyKind": "string",
    "localName": "turn-allowed",
    "osdkProperty": "turnAllowed",
    "occurrences": 3
  },
  {
    "ednKey": "wrap-up",
    "keyKind": "string",
    "localName": "wrap-up",
    "osdkProperty": "wrapUp",
    "occurrences": 3
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "SystemOneLoopRecord",
    "record": {
      "recordId": "cloud-itonami/itonami-agent::system-one/loop.edn#root",
      "artifactId": "cloud-itonami/itonami-agent::system-one/loop.edn",
      "title": "cloud-itonami/itonami-agent::system-one/loop.edn#root",
      "id": "itonami-agent-loop",
      "moduleFile": "src/itonami/agent/loop_rules.kotoba",
      "preservedCheck": "(if (= (marker) 7) 0 1000)",
      "program": "{\":goal\":\"itonami-agent run loop rules. turn-allowed(n, max-turns) is whether n is less than max-turns. budget-exhausted(elapsed, budget) is: if zero is less than budget then (budget is less than elapsed) else false. wrap-up(elapsed, budget) is: if zero is less than budget then (if (5 times elapsed) is less than (4 times budget) then false else true) else false. may-continue(n, max-turns, elapsed, budget) is: if turn-allowed(n, max-turns) then (if budget-exhausted(elapsed, budget) then false else true) else false.\",\":stages\":[{\":id\":\"turns\",\":goal\":\"Outermost: less-than with n first and max-turns second.\",\":operations\":[\"less-than\"],\":calls\":[],\":depends-on\":[]},{\":id\":\"budget\",\":goal\":\"Run-budget predicates: both are false whenever budget is not positive.\",\":operations\":[\"less-than\",\"multiply\",\"if-bool\"],\":calls\":[],\":depends-on\":[]},{\":id\":\"loop\",\":goal\":\"Outermost: if. Condition: turn-allowed(n, max-turns). Then: if budget-exhausted(elapsed, budget) then false else true. Else: literal false.\",\":operations\":[\"if-bool\"],\":calls\":[\"turn-allowed\",\"budget-exhausted\"],\":depends-on\":[\"turns\",\"budget\"]}],\":functions\":[{\":id\":\"turn-allowed\",\":stage\":\"turns\",\":goal\":\"less-than with n first and max-turns second.\",\":args\":[{\":name\":\"n\",\":type\":\":i64\"},{\":name\":\"max-turns\",\":type\":\":i64\"}],\":returns\":\":bool\"},{\":id\":\"budget-exhausted\",\":stage\":\"budget\",\":goal\":\"Outermost: if. Condition: zero less than budget. Then: budget less than elapsed. Else: literal false.\",\":args\":[{\":name\":\"elapsed\",\":type\":\":i64\"},{\":name\":\"budget\",\":type\":\":i64\"}],\":returns\":\":bool\"},{\":id\":\"wrap-up\",\":stage\":\"budget\",\":goal\":\"Outermost: if. Condition: zero less than budget. Then: if (5 times elapsed) less than (4 times budget) then literal false else literal true. Else: literal false.\",\":args\":[{\":name\":\"elapsed\",\":type\":\":i64\"},{\":name\":\"budget\",\":type\":\":i64\"}],\":returns\":\":bool\"},{\":id\":\"may-continue\",\":stage\":\"loop\",\":goal\":\"Outermost: if. Condition: turn-allowed(n, max-turns). Then: if budget-exhausted(elapsed, budget) then literal false else literal true. Else: literal false.\",\":args\":[{\":name\":\"n\",\":type\":\":i64\"},{\":name\":\"max-turns\",\":type\":\":i64\"},{\":name\":\"elapsed\",\":type\":\":i64\"},{\":name\":\"budget\",\":type\":\":i64\"}],\":returns\":\":bool\"}],\":literals\":[{\":id\":\"zero\",\":type\":\":i64\",\":value\":0},{\":id\":\"four\",\":type\":\":i64\",\":value\":4},{\":id\":\"five\",\":type\":\":i64\",\":value\":5},{\":id\":\"true\",\":type\":\":bool\",\":value\":true},{\":id\":\"false\",\":type\":\":bool\",\":value\":false}],\":max-decisions\":128,\":max-depth\":6,\":candidate-limit\":8}",
      "baseline": "(ns itonami.agent.loop-rules (:export [turn-allowed budget-exhausted wrap-up may-continue marker]))\n;; loop.cljk: exit at n >= max_turns; budget_exhausted when budget > 0 (pos?, so a negative budget disables it) and elapsed > budget; wrap-up notice when elapsed >= 0.8 * budget (5*elapsed >= 4*budget).\n(defn turn-allowed [n :i64 max-turns :i64] :bool false)\n(defn budget-exhausted [elapsed :i64 budget :i64] :bool false)\n(defn wrap-up [elapsed :i64 budget :i64] :bool false)\n(defn may-continue [n :i64 max-turns :i64 elapsed :i64 budget :i64] :bool false)\n(defn marker [] :i64 7)\n",
      "check": ";; Fixed acceptance checks (exhaustive grids, independent oracles) per function; marker must stay 7.\n(defn chk-turn [n :i64 x :i64] :i64 (if (< n x) 1 0))\n(defn chk-exhausted [e :i64 b :i64] :i64 (if (< 0 b) (if (< b e) 1 0) 0))\n(defn chk-wrap [e :i64 b :i64] :i64 (if (< 0 b) (if (< (* 5 e) (* 4 b)) 0 1) 0))\n(defn chk-bool [x :bool want :i64] :i64 (if x (- 1 want) want))\n(defn chk-case-turn-allowed [n :i64 x :i64] :i64 (chk-bool (turn-allowed n x) (chk-turn n x)))\n(defn chk-turn-allowed-n [n :i64 bad :i64] :i64 (if (< n 13) (chk-turn-allowed-n (+ n 1) (chk-turn-allowed-x n 0 bad)) bad))\n(defn chk-turn-allowed-x [n :i64 x :i64 bad :i64] :i64 (if (< x 13) (chk-turn-allowed-x n (+ x 1) (+ bad (chk-case-turn-allowed n x))) bad))\n(defn chk-case-budget-exhausted [e :i64 b :i64] :i64 (chk-bool (budget-exhausted e b) (chk-exhausted e b)))\n(defn chk-budget-exhausted-e [e :i64 bad :i64] :i64 (if (< e 41) (chk-budget-exhausted-e (+ e 1) (chk-budget-exhausted-b e -8 bad)) bad))\n(defn chk-budget-exhausted-b [e :i64 b :i64 bad :i64] :i64 (if (< b 41) (chk-budget-exhausted-b e (+ b 1) (+ bad (chk-case-budget-exhausted e b))) bad))\n(defn chk-case-wrap-up [e :i64 b :i64] :i64 (chk-bool (wrap-up e b) (chk-wrap e b)))\n(defn chk-wrap-up-e [e :i64 bad :i64] :i64 (if (< e 41) (chk-wrap-up-e (+ e 1) (chk-wrap-up-b e -8 bad)) bad))\n(defn chk-wrap-up-b [e :i64 b :i64 bad :i64] :i64 (if (< b 41) (chk-wrap-up-b e (+ b 1) (+ bad (chk-case-wrap-up e b))) bad))\n(defn chk-case-may-continue [n :i64 x :i64 e :i64 b :i64] :i64 (chk-bool (may-continue n x e b) (* (chk-turn n x) (- 1 (chk-exhausted e b)))))\n(defn chk-may-continue-n [n :i64 bad :i64] :i64 (if (< n 7) (chk-may-continue-n (+ n 1) (chk-may-continue-x n 0 bad)) bad))\n(defn chk-may-continue-x [n :i64 x :i64 bad :i64] :i64 (if (< x 7) (chk-may-continue-x n (+ x 1) (chk-may-continue-e n x 0 bad)) bad))\n(defn chk-may-continue-e [n :i64 x :i64 e :i64 bad :i64] :i64 (if (< e 13) (chk-may-continue-e n x (+ e 1) (chk-may-continue-b n x e -4 bad)) bad))\n(defn chk-may-continue-b [n :i64 x :i64 e :i64 b :i64 bad :i64] :i64 (if (< b 13) (chk-may-continue-b n x e (+ b 1) (+ bad (chk-case-may-continue n x e b))) bad))\n",
      "checks": "{\"turn-allowed\":\"(chk-turn-allowed-n 0 0)\",\"budget-exhausted\":\"(chk-budget-exhausted-e 0 0)\",\"wrap-up\":\"(chk-wrap-up-e 0 0)\",\"may-continue\":\"(chk-may-continue-n 0 0)\"}",
      "cases": 15016,
      "known": "{\"turn-allowed\":\"(< n max-turns)\",\"budget-exhausted\":\"(if (< 0 budget) (< budget elapsed) false)\",\"wrap-up\":\"(if (< 0 budget) (if (< (* 5 elapsed) (* 4 budget)) false true) false)\",\"may-continue\":\"(if (turn-allowed n max-turns) (if (budget-exhausted elapsed budget) false true) false)\"}",
      "wrong": "{\"turn-allowed\":\"(< n max-turns)\",\"budget-exhausted\":\"(< budget elapsed)\",\"wrap-up\":\"(if (< 0 budget) (if (< (* 5 elapsed) (* 4 budget)) false true) false)\",\"may-continue\":\"(if (turn-allowed n max-turns) (if (budget-exhausted elapsed budget) false true) false)\"}"
    }
  }
] as const;

export const CANONICAL_EDN_FORMS = [
  {
    "$edn": "map",
    "entries": [
      [
        {
          "$edn": "kw",
          "name": "id"
        },
        "itonami-agent-loop"
      ],
      [
        {
          "$edn": "kw",
          "name": "title"
        },
        "itonami-agent run loop: turns, run budget and wrap-up notice"
      ],
      [
        {
          "$edn": "kw",
          "name": "module-file"
        },
        "src/itonami/agent/loop_rules.kotoba"
      ],
      [
        {
          "$edn": "kw",
          "name": "preserved-check"
        },
        "(if (= (marker) 7) 0 1000)"
      ],
      [
        {
          "$edn": "kw",
          "name": "program"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "goal"
              },
              "itonami-agent run loop rules. turn-allowed(n, max-turns) is whether n is less than max-turns. budget-exhausted(elapsed, budget) is: if zero is less than budget then (budget is less than elapsed) else false. wrap-up(elapsed, budget) is: if zero is less than budget then (if (5 times elapsed) is less than (4 times budget) then false else true) else false. may-continue(n, max-turns, elapsed, budget) is: if turn-allowed(n, max-turns) then (if budget-exhausted(elapsed, budget) then false else true) else false."
            ],
            [
              {
                "$edn": "kw",
                "name": "stages"
              },
              {
                "$edn": "vec",
                "items": [
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "turns"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "goal"
                        },
                        "Outermost: less-than with n first and max-turns second."
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "operations"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "less-than"
                          ]
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "calls"
                        },
                        {
                          "$edn": "vec",
                          "items": []
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "depends-on"
                        },
                        {
                          "$edn": "vec",
                          "items": []
                        }
                      ]
                    ]
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "budget"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "goal"
                        },
                        "Run-budget predicates: both are false whenever budget is not positive."
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "operations"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "less-than",
                            "multiply",
                            "if-bool"
                          ]
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "calls"
                        },
                        {
                          "$edn": "vec",
                          "items": []
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "depends-on"
                        },
                        {
                          "$edn": "vec",
                          "items": []
                        }
                      ]
                    ]
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "loop"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "goal"
                        },
                        "Outermost: if. Condition: turn-allowed(n, max-turns). Then: if budget-exhausted(elapsed, budget) then false else true. Else: literal false."
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "operations"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "if-bool"
                          ]
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "calls"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "turn-allowed",
                            "budget-exhausted"
                          ]
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "depends-on"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "turns",
                            "budget"
                          ]
                        }
                      ]
                    ]
                  }
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "functions"
              },
              {
                "$edn": "vec",
                "items": [
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "turn-allowed"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "stage"
                        },
                        "turns"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "goal"
                        },
                        "less-than with n first and max-turns second."
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "args"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "map",
                              "entries": [
                                [
                                  {
                                    "$edn": "kw",
                                    "name": "name"
                                  },
                                  "n"
                                ],
                                [
                                  {
                                    "$edn": "kw",
                                    "name": "type"
                                  },
                                  {
                                    "$edn": "kw",
                                    "name": "i64"
                                  }
                                ]
                              ]
                            },
                            {
                              "$edn": "map",
                              "entries": [
                                [
                                  {
                                    "$edn": "kw",
                                    "name": "name"
                                  },
                                  "max-turns"
                                ],
                                [
                                  {
                                    "$edn": "kw",
                                    "name": "type"
                                  },
                                  {
                                    "$edn": "kw",
                                    "name": "i64"
                                  }
                                ]
                              ]
                            }
                          ]
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "returns"
                        },
                        {
                          "$edn": "kw",
                          "name": "bool"
                        }
                      ]
                    ]
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "budget-exhausted"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "stage"
                        },
                        "budget"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "goal"
                        },
                        "Outermost: if. Condition: zero less than budget. Then: budget less than elapsed. Else: literal false."
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "args"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "map",
                              "entries": [
                                [
                                  {
                                    "$edn": "kw",
                                    "name": "name"
                                  },
                                  "elapsed"
                                ],
                                [
                                  {
                                    "$edn": "kw",
                                    "name": "type"
                                  },
                                  {
                                    "$edn": "kw",
                                    "name": "i64"
                                  }
                                ]
                              ]
                            },
                            {
                              "$edn": "map",
                              "entries": [
                                [
                                  {
                                    "$edn": "kw",
                                    "name": "name"
                                  },
                                  "budget"
                                ],
                                [
                                  {
                                    "$edn": "kw",
                                    "name": "type"
                                  },
                                  {
                                    "$edn": "kw",
                                    "name": "i64"
                                  }
                                ]
                              ]
                            }
                          ]
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "returns"
                        },
                        {
                          "$edn": "kw",
                          "name": "bool"
                        }
                      ]
                    ]
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "wrap-up"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "stage"
                        },
                        "budget"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "goal"
                        },
                        "Outermost: if. Condition: zero less than budget. Then: if (5 times elapsed) less than (4 times budget) then literal false else literal true. Else: literal false."
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "args"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "map",
                              "entries": [
                                [
                                  {
                                    "$edn": "kw",
                                    "name": "name"
                                  },
                                  "elapsed"
                                ],
                                [
                                  {
                                    "$edn": "kw",
                                    "name": "type"
                                  },
                                  {
                                    "$edn": "kw",
                                    "name": "i64"
                                  }
                                ]
                              ]
                            },
                            {
                              "$edn": "map",
                              "entries": [
                                [
                                  {
                                    "$edn": "kw",
                                    "name": "name"
                                  },
                                  "budget"
                                ],
                                [
                                  {
                                    "$edn": "kw",
                                    "name": "type"
                                  },
                                  {
                                    "$edn": "kw",
                                    "name": "i64"
                                  }
                                ]
                              ]
                            }
                          ]
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "returns"
                        },
                        {
                          "$edn": "kw",
                          "name": "bool"
                        }
                      ]
                    ]
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "may-continue"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "stage"
                        },
                        "loop"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "goal"
                        },
                        "Outermost: if. Condition: turn-allowed(n, max-turns). Then: if budget-exhausted(elapsed, budget) then literal false else literal true. Else: literal false."
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "args"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "map",
                              "entries": [
                                [
                                  {
                                    "$edn": "kw",
                                    "name": "name"
                                  },
                                  "n"
                                ],
                                [
                                  {
                                    "$edn": "kw",
                                    "name": "type"
                                  },
                                  {
                                    "$edn": "kw",
                                    "name": "i64"
                                  }
                                ]
                              ]
                            },
                            {
                              "$edn": "map",
                              "entries": [
                                [
                                  {
                                    "$edn": "kw",
                                    "name": "name"
                                  },
                                  "max-turns"
                                ],
                                [
                                  {
                                    "$edn": "kw",
                                    "name": "type"
                                  },
                                  {
                                    "$edn": "kw",
                                    "name": "i64"
                                  }
                                ]
                              ]
                            },
                            {
                              "$edn": "map",
                              "entries": [
                                [
                                  {
                                    "$edn": "kw",
                                    "name": "name"
                                  },
                                  "elapsed"
                                ],
                                [
                                  {
                                    "$edn": "kw",
                                    "name": "type"
                                  },
                                  {
                                    "$edn": "kw",
                                    "name": "i64"
                                  }
                                ]
                              ]
                            },
                            {
                              "$edn": "map",
                              "entries": [
                                [
                                  {
                                    "$edn": "kw",
                                    "name": "name"
                                  },
                                  "budget"
                                ],
                                [
                                  {
                                    "$edn": "kw",
                                    "name": "type"
                                  },
                                  {
                                    "$edn": "kw",
                                    "name": "i64"
                                  }
                                ]
                              ]
                            }
                          ]
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "returns"
                        },
                        {
                          "$edn": "kw",
                          "name": "bool"
                        }
                      ]
                    ]
                  }
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "literals"
              },
              {
                "$edn": "vec",
                "items": [
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "zero"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        {
                          "$edn": "kw",
                          "name": "i64"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        0
                      ]
                    ]
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "four"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        {
                          "$edn": "kw",
                          "name": "i64"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        4
                      ]
                    ]
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "five"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        {
                          "$edn": "kw",
                          "name": "i64"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        5
                      ]
                    ]
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "true"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        {
                          "$edn": "kw",
                          "name": "bool"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        true
                      ]
                    ]
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "id"
                        },
                        "false"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "type"
                        },
                        {
                          "$edn": "kw",
                          "name": "bool"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "value"
                        },
                        false
                      ]
                    ]
                  }
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "max-decisions"
              },
              128
            ],
            [
              {
                "$edn": "kw",
                "name": "max-depth"
              },
              6
            ],
            [
              {
                "$edn": "kw",
                "name": "candidate-limit"
              },
              8
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "baseline"
        },
        "(ns itonami.agent.loop-rules (:export [turn-allowed budget-exhausted wrap-up may-continue marker]))\n;; loop.cljk: exit at n >= max_turns; budget_exhausted when budget > 0 (pos?, so a negative budget disables it) and elapsed > budget; wrap-up notice when elapsed >= 0.8 * budget (5*elapsed >= 4*budget).\n(defn turn-allowed [n :i64 max-turns :i64] :bool false)\n(defn budget-exhausted [elapsed :i64 budget :i64] :bool false)\n(defn wrap-up [elapsed :i64 budget :i64] :bool false)\n(defn may-continue [n :i64 max-turns :i64 elapsed :i64 budget :i64] :bool false)\n(defn marker [] :i64 7)\n"
      ],
      [
        {
          "$edn": "kw",
          "name": "check"
        },
        ";; Fixed acceptance checks (exhaustive grids, independent oracles) per function; marker must stay 7.\n(defn chk-turn [n :i64 x :i64] :i64 (if (< n x) 1 0))\n(defn chk-exhausted [e :i64 b :i64] :i64 (if (< 0 b) (if (< b e) 1 0) 0))\n(defn chk-wrap [e :i64 b :i64] :i64 (if (< 0 b) (if (< (* 5 e) (* 4 b)) 0 1) 0))\n(defn chk-bool [x :bool want :i64] :i64 (if x (- 1 want) want))\n(defn chk-case-turn-allowed [n :i64 x :i64] :i64 (chk-bool (turn-allowed n x) (chk-turn n x)))\n(defn chk-turn-allowed-n [n :i64 bad :i64] :i64 (if (< n 13) (chk-turn-allowed-n (+ n 1) (chk-turn-allowed-x n 0 bad)) bad))\n(defn chk-turn-allowed-x [n :i64 x :i64 bad :i64] :i64 (if (< x 13) (chk-turn-allowed-x n (+ x 1) (+ bad (chk-case-turn-allowed n x))) bad))\n(defn chk-case-budget-exhausted [e :i64 b :i64] :i64 (chk-bool (budget-exhausted e b) (chk-exhausted e b)))\n(defn chk-budget-exhausted-e [e :i64 bad :i64] :i64 (if (< e 41) (chk-budget-exhausted-e (+ e 1) (chk-budget-exhausted-b e -8 bad)) bad))\n(defn chk-budget-exhausted-b [e :i64 b :i64 bad :i64] :i64 (if (< b 41) (chk-budget-exhausted-b e (+ b 1) (+ bad (chk-case-budget-exhausted e b))) bad))\n(defn chk-case-wrap-up [e :i64 b :i64] :i64 (chk-bool (wrap-up e b) (chk-wrap e b)))\n(defn chk-wrap-up-e [e :i64 bad :i64] :i64 (if (< e 41) (chk-wrap-up-e (+ e 1) (chk-wrap-up-b e -8 bad)) bad))\n(defn chk-wrap-up-b [e :i64 b :i64 bad :i64] :i64 (if (< b 41) (chk-wrap-up-b e (+ b 1) (+ bad (chk-case-wrap-up e b))) bad))\n(defn chk-case-may-continue [n :i64 x :i64 e :i64 b :i64] :i64 (chk-bool (may-continue n x e b) (* (chk-turn n x) (- 1 (chk-exhausted e b)))))\n(defn chk-may-continue-n [n :i64 bad :i64] :i64 (if (< n 7) (chk-may-continue-n (+ n 1) (chk-may-continue-x n 0 bad)) bad))\n(defn chk-may-continue-x [n :i64 x :i64 bad :i64] :i64 (if (< x 7) (chk-may-continue-x n (+ x 1) (chk-may-continue-e n x 0 bad)) bad))\n(defn chk-may-continue-e [n :i64 x :i64 e :i64 bad :i64] :i64 (if (< e 13) (chk-may-continue-e n x (+ e 1) (chk-may-continue-b n x e -4 bad)) bad))\n(defn chk-may-continue-b [n :i64 x :i64 e :i64 b :i64 bad :i64] :i64 (if (< b 13) (chk-may-continue-b n x e (+ b 1) (+ bad (chk-case-may-continue n x e b))) bad))\n"
      ],
      [
        {
          "$edn": "kw",
          "name": "checks"
        },
        {
          "$edn": "map",
          "entries": [
            [
              "turn-allowed",
              "(chk-turn-allowed-n 0 0)"
            ],
            [
              "budget-exhausted",
              "(chk-budget-exhausted-e 0 0)"
            ],
            [
              "wrap-up",
              "(chk-wrap-up-e 0 0)"
            ],
            [
              "may-continue",
              "(chk-may-continue-n 0 0)"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "cases"
        },
        15016
      ],
      [
        {
          "$edn": "kw",
          "name": "known"
        },
        {
          "$edn": "map",
          "entries": [
            [
              "turn-allowed",
              "(< n max-turns)"
            ],
            [
              "budget-exhausted",
              "(if (< 0 budget) (< budget elapsed) false)"
            ],
            [
              "wrap-up",
              "(if (< 0 budget) (if (< (* 5 elapsed) (* 4 budget)) false true) false)"
            ],
            [
              "may-continue",
              "(if (turn-allowed n max-turns) (if (budget-exhausted elapsed budget) false true) false)"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "wrong"
        },
        {
          "$edn": "map",
          "entries": [
            [
              "turn-allowed",
              "(< n max-turns)"
            ],
            [
              "budget-exhausted",
              "(< budget elapsed)"
            ],
            [
              "wrap-up",
              "(if (< 0 budget) (if (< (* 5 elapsed) (* 4 budget)) false true) false)"
            ],
            [
              "may-continue",
              "(if (turn-allowed n max-turns) (if (budget-exhausted elapsed budget) false true) false)"
            ]
          ]
        }
      ]
    ]
  }
] as const;
