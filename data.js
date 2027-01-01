window.__SERENITY_REPORT_DATA__ = {
  "schemaVersion": 1,
  "summary": {
    "title": "acceptance-tests",
    "totalScenarios": 1,
    "outcomes": {
      "passed": 1,
      "failed": 0,
      "pending": 0,
      "skipped": 0,
      "compromised": 0,
      "error": 0
    },
    "duration": 1164,
    "startedAt": "2027-01-01T22:59:14.302Z",
    "finishedAt": "2027-01-01T22:59:15.466Z",
    "testRunner": "Mocha"
  },
  "scenarios": [
    {
      "name": "tells people what they're reading",
      "category": "serenity-js website",
      "outcome": "SUCCESS",
      "duration": 1164,
      "startedAt": "2027-01-01T22:59:14.302Z",
      "source": {
        "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts"
      },
      "tags": [
        {
          "type": "feature",
          "name": "serenity-js website"
        },
        {
          "type": "tag",
          "name": "wip"
        },
        {
          "type": "browser",
          "name": "chrome 129.0.6668.100"
        },
        {
          "type": "platform",
          "name": "Linux"
        },
        {
          "type": "module",
          "name": "serenity-js-mocha-protractor-template"
        }
      ],
      "activities": [
        {
          "name": "Alice disables synchronisation with Angular",
          "outcome": "SUCCESS",
          "duration": 20,
          "children": [],
          "type": "Interaction",
          "startedAt": "2027-01-01T22:59:14.317Z",
          "location": {
            "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
            "line": 12,
            "column": 24
          },
          "artifacts": [
            {
              "path": "test-runs/4392/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
              "type": "screenshot"
            }
          ]
        },
        {
          "name": "Alice navigates to \"https://serenity-js.org\"",
          "outcome": "SUCCESS",
          "duration": 978,
          "children": [],
          "type": "Interaction",
          "startedAt": "2027-01-01T22:59:14.368Z",
          "location": {
            "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
            "line": 13,
            "column": 22
          },
          "artifacts": [
            {
              "path": "test-runs/4392/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
              "type": "screenshot"
            }
          ]
        },
        {
          "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
          "outcome": "SUCCESS",
          "duration": 5,
          "children": [],
          "type": "Interaction",
          "startedAt": "2027-01-01T22:59:15.398Z",
          "location": {
            "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
            "line": 14,
            "column": 20
          },
          "artifacts": [
            {
              "path": "test-runs/4392/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
              "type": "screenshot"
            }
          ]
        }
      ],
      "executionHistory": [
        {
          "outcome": "SUCCESS",
          "run": "4137",
          "timestamp": "2026-08-17T18:46:31.378Z",
          "startedAt": "2026-08-17T18:46:31.378Z",
          "duration": 1541,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 7,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-17T18:46:31.398Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4137/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 1350,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-17T18:46:31.446Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4137/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-25cb083aa4.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 8,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-17T18:46:32.837Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4137/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----25cb083aa4.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4142",
          "timestamp": "2026-08-17T18:53:13.908Z",
          "startedAt": "2026-08-17T18:53:13.908Z",
          "duration": 850,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 6,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-17T18:53:13.928Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4142/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 649,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-17T18:53:13.975Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4142/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-25cb083aa4.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 9,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-17T18:53:14.686Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4142/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----25cb083aa4.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4146",
          "timestamp": "2026-08-18T09:14:50.649Z",
          "startedAt": "2026-08-18T09:14:50.649Z",
          "duration": 1224,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 7,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-18T09:14:50.671Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4146/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 1020,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-18T09:14:50.719Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4146/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-25cb083aa4.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 8,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-18T09:14:51.791Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4146/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----25cb083aa4.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4147",
          "timestamp": "2026-08-18T09:15:16.840Z",
          "startedAt": "2026-08-18T09:15:16.840Z",
          "duration": 1282,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 6,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-18T09:15:16.855Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4147/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 1121,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-18T09:15:16.881Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4147/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-25cb083aa4.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 7,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-18T09:15:18.052Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4147/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----25cb083aa4.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4148",
          "timestamp": "2026-08-18T09:15:07.794Z",
          "startedAt": "2026-08-18T09:15:07.794Z",
          "duration": 769,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 7,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-18T09:15:07.814Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4148/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 585,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-18T09:15:07.862Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4148/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-25cb083aa4.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 11,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-18T09:15:08.488Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4148/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----25cb083aa4.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4151",
          "timestamp": "2026-08-18T09:18:12.185Z",
          "startedAt": "2026-08-18T09:18:12.185Z",
          "duration": 980,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 6,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-18T09:18:12.206Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4151/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 772,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-18T09:18:12.244Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4151/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-25cb083aa4.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 11,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-18T09:18:13.078Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4151/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----25cb083aa4.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4153",
          "timestamp": "2026-08-18T10:36:39.393Z",
          "startedAt": "2026-08-18T10:36:39.393Z",
          "duration": 1097,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 7,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-18T10:36:39.413Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4153/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 884,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-18T10:36:39.451Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4153/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-25cb083aa4.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 8,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-18T10:36:40.407Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4153/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----25cb083aa4.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4156",
          "timestamp": "2026-08-20T11:16:13.662Z",
          "startedAt": "2026-08-20T11:16:13.662Z",
          "duration": 1120,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 6,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-20T11:16:13.683Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4156/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 914,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-20T11:16:13.730Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4156/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-25cb083aa4.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 11,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-20T11:16:14.695Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4156/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----25cb083aa4.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4159",
          "timestamp": "2026-08-20T12:44:30.750Z",
          "startedAt": "2026-08-20T12:44:30.750Z",
          "duration": 1069,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 6,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-20T12:44:30.765Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4159/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 918,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-20T12:44:30.811Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4159/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-25cb083aa4.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 6,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-20T12:44:31.760Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4159/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----25cb083aa4.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4162",
          "timestamp": "2026-08-21T04:48:10.009Z",
          "startedAt": "2026-08-21T04:48:10.009Z",
          "duration": 1529,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 7,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-21T04:48:10.031Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4162/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 1331,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-21T04:48:10.070Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4162/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 9,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-21T04:48:11.464Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4162/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4169",
          "timestamp": "2026-08-27T01:44:24.700Z",
          "startedAt": "2026-08-27T01:44:24.700Z",
          "duration": 1206,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 6,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-27T01:44:24.716Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4169/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 1021,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-27T01:44:24.753Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4169/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 7,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-27T01:44:25.826Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4169/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4172",
          "timestamp": "2026-08-27T11:31:21.898Z",
          "startedAt": "2026-08-27T11:31:21.898Z",
          "duration": 2352,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 8,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-27T11:31:21.916Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4172/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 2133,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-27T11:31:21.964Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4172/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 8,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-27T11:31:24.167Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4172/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4176",
          "timestamp": "2026-08-31T04:44:44.551Z",
          "startedAt": "2026-08-31T04:44:44.551Z",
          "duration": 713,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 7,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-31T04:44:44.572Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4176/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 512,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-31T04:44:44.610Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4176/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 8,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-08-31T04:44:45.193Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4176/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4184",
          "timestamp": "2026-09-04T17:40:50.177Z",
          "startedAt": "2026-09-04T17:40:50.177Z",
          "duration": 1228,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 6,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-09-04T17:40:50.195Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4184/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 1049,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-09-04T17:40:50.232Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4184/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 7,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-09-04T17:40:51.334Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4184/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4193",
          "timestamp": "2026-09-10T03:10:43.525Z",
          "startedAt": "2026-09-10T03:10:43.525Z",
          "duration": 1633,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 6,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-09-10T03:10:43.545Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4193/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 1412,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-09-10T03:10:43.592Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4193/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 8,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-09-10T03:10:45.065Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4193/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4196",
          "timestamp": "2026-09-10T09:41:50.115Z",
          "startedAt": "2026-09-10T09:41:50.115Z",
          "duration": 886,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 7,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-09-10T09:41:50.138Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4196/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 680,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-09-10T09:41:50.187Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4196/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 9,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-09-10T09:41:50.928Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4196/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4202",
          "timestamp": "2026-09-11T00:18:29.218Z",
          "startedAt": "2026-09-11T00:18:29.218Z",
          "duration": 1060,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 6,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-09-11T00:18:29.239Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4202/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 865,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-09-11T00:18:29.276Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4202/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 11,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-09-11T00:18:30.203Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4202/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4211",
          "timestamp": "2026-09-16T02:46:28.399Z",
          "startedAt": "2026-09-16T02:46:28.399Z",
          "duration": 1301,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 7,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-09-16T02:46:28.420Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4211/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 1095,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-09-16T02:46:28.470Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4211/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 9,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-09-16T02:46:29.626Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4211/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4214",
          "timestamp": "2026-09-16T04:39:20.351Z",
          "startedAt": "2026-09-16T04:39:20.351Z",
          "duration": 903,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 6,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-09-16T04:39:20.372Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4214/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 674,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-09-16T04:39:20.420Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4214/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 9,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-09-16T04:39:21.158Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4214/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4221",
          "timestamp": "2026-09-19T06:11:44.119Z",
          "startedAt": "2026-09-19T06:11:44.119Z",
          "duration": 1099,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 6,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-09-19T06:11:44.139Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4221/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 917,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-09-19T06:11:44.187Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4221/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 8,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-09-19T06:11:45.146Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4221/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4230",
          "timestamp": "2026-09-26T07:54:44.141Z",
          "startedAt": "2026-09-26T07:54:44.141Z",
          "duration": 924,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 6,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-09-26T07:54:44.161Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4230/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 712,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-09-26T07:54:44.209Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4230/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 10,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-09-26T07:54:44.982Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4230/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4238",
          "timestamp": "2026-10-02T05:12:24.324Z",
          "startedAt": "2026-10-02T05:12:24.324Z",
          "duration": 1606,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 7,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-02T05:12:24.346Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4238/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 1361,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-02T05:12:24.395Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4238/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 7,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-02T05:12:25.828Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4238/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4247",
          "timestamp": "2026-10-08T07:48:52.619Z",
          "startedAt": "2026-10-08T07:48:52.619Z",
          "duration": 944,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 20,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-08T07:48:52.640Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4247/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 727,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-08T07:48:52.691Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4247/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 10,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-08T07:48:53.480Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4247/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4252",
          "timestamp": "2026-10-09T06:36:52.064Z",
          "startedAt": "2026-10-09T06:36:52.064Z",
          "duration": 1012,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 6,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-09T06:36:52.086Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4252/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 816,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-09T06:36:52.124Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4252/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 10,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-09T06:36:53.002Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4252/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4256",
          "timestamp": "2026-10-10T06:33:25.602Z",
          "startedAt": "2026-10-10T06:33:25.602Z",
          "duration": 1044,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 4,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-10T06:33:25.614Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4256/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 876,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-10T06:33:25.648Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4256/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 18,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-10T06:33:26.565Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4256/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4259",
          "timestamp": "2026-10-11T05:29:43.678Z",
          "startedAt": "2026-10-11T05:29:43.678Z",
          "duration": 1254,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 7,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-11T05:29:43.700Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4259/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 1041,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-11T05:29:43.747Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4259/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 8,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-11T05:29:44.849Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4259/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4265",
          "timestamp": "2026-10-13T17:47:08.240Z",
          "startedAt": "2026-10-13T17:47:08.240Z",
          "duration": 918,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 7,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-13T17:47:08.262Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4265/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 696,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-13T17:47:08.303Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4265/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 9,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-13T17:47:09.084Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4265/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4270",
          "timestamp": "2026-10-14T21:55:34.505Z",
          "startedAt": "2026-10-14T21:55:34.505Z",
          "duration": 1531,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 6,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-14T21:55:34.525Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4270/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 1338,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-14T21:55:34.562Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4270/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 7,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-14T21:55:35.953Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4270/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4273",
          "timestamp": "2026-10-15T09:58:30.922Z",
          "startedAt": "2026-10-15T09:58:30.922Z",
          "duration": 1242,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 6,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-15T09:58:30.943Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4273/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 1042,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-15T09:58:30.990Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4273/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 8,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-15T09:58:32.082Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4273/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4281",
          "timestamp": "2026-10-21T18:10:41.623Z",
          "startedAt": "2026-10-21T18:10:41.623Z",
          "duration": 1129,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 8,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-21T18:10:41.645Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4281/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 938,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-21T18:10:41.685Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4281/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 13,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-21T18:10:42.674Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4281/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4291",
          "timestamp": "2026-10-28T23:58:56.557Z",
          "startedAt": "2026-10-28T23:58:56.557Z",
          "duration": 1393,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 7,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-28T23:58:56.579Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4291/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 1185,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-28T23:58:56.628Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4291/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 8,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-28T23:58:57.877Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4291/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4296",
          "timestamp": "2026-10-29T08:57:28.237Z",
          "startedAt": "2026-10-29T08:57:28.237Z",
          "duration": 1295,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 7,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-29T08:57:28.259Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4296/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 1102,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-29T08:57:28.296Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4296/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 8,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-10-29T08:57:29.449Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4296/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4305",
          "timestamp": "2026-11-16T00:46:25.795Z",
          "startedAt": "2026-11-16T00:46:25.795Z",
          "duration": 1081,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 5,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-11-16T00:46:25.810Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4305/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 929,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-11-16T00:46:25.835Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4305/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 7,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-11-16T00:46:26.814Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4305/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4309",
          "timestamp": "2026-11-16T05:30:12.998Z",
          "startedAt": "2026-11-16T05:30:12.998Z",
          "duration": 2159,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 6,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-11-16T05:30:13.020Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4309/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 1952,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-11-16T05:30:13.068Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4309/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 9,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-11-16T05:30:15.072Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4309/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4316",
          "timestamp": "2026-11-18T06:25:42.458Z",
          "startedAt": "2026-11-18T06:25:42.458Z",
          "duration": 2534,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 5,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-11-18T06:25:42.472Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4316/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 2361,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-11-18T06:25:42.508Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4316/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 6,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-11-18T06:25:44.922Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4316/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4322",
          "timestamp": "2026-11-23T07:23:56.417Z",
          "startedAt": "2026-11-23T07:23:56.417Z",
          "duration": 1398,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 4,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-11-23T07:23:56.429Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4322/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 1120,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-11-23T07:23:56.465Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4322/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 6,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-11-23T07:23:57.746Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4322/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4332",
          "timestamp": "2026-11-26T01:35:34.587Z",
          "startedAt": "2026-11-26T01:35:34.587Z",
          "duration": 1044,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 5,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-11-26T01:35:34.602Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4332/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 889,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-11-26T01:35:34.627Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4332/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 10,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-11-26T01:35:35.567Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4332/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4343",
          "timestamp": "2026-12-01T10:47:53.375Z",
          "startedAt": "2026-12-01T10:47:53.375Z",
          "duration": 956,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 6,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-12-01T10:47:53.397Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4343/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 759,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-12-01T10:47:53.434Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4343/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 13,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-12-01T10:47:54.254Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4343/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4352",
          "timestamp": "2026-12-10T04:42:32.715Z",
          "startedAt": "2026-12-10T04:42:32.715Z",
          "duration": 1053,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 5,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-12-10T04:42:32.729Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4352/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 902,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-12-10T04:42:32.755Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4352/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 6,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-12-10T04:42:33.709Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4352/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4357",
          "timestamp": "2026-12-11T04:39:04.002Z",
          "startedAt": "2026-12-11T04:39:04.002Z",
          "duration": 1086,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 5,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-12-11T04:39:04.018Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4357/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 905,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-12-11T04:39:04.055Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4357/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 12,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-12-11T04:39:05.012Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4357/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4366",
          "timestamp": "2026-12-16T19:30:51.766Z",
          "startedAt": "2026-12-16T19:30:51.766Z",
          "duration": 1013,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 5,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-12-16T19:30:51.781Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4366/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 849,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-12-16T19:30:51.818Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4366/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 7,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-12-16T19:30:52.719Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4366/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4374",
          "timestamp": "2026-12-19T06:27:55.986Z",
          "startedAt": "2026-12-19T06:27:55.986Z",
          "duration": 1127,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 6,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-12-19T06:27:56.002Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4374/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 950,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-12-19T06:27:56.040Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4374/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 9,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-12-19T06:27:57.030Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4374/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4378",
          "timestamp": "2026-12-22T01:08:20.697Z",
          "startedAt": "2026-12-22T01:08:20.697Z",
          "duration": 934,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 6,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-12-22T01:08:20.719Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4378/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 728,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-12-22T01:08:20.766Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4378/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 13,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-12-22T01:08:21.555Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4378/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4382",
          "timestamp": "2026-12-24T18:03:32.930Z",
          "startedAt": "2026-12-24T18:03:32.930Z",
          "duration": 1580,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 6,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-12-24T18:03:32.946Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4382/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 1198,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-12-24T18:03:32.994Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4382/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 8,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-12-24T18:03:34.428Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4382/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4387",
          "timestamp": "2026-12-31T18:38:24.099Z",
          "startedAt": "2026-12-31T18:38:24.099Z",
          "duration": 1257,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 10,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-12-31T18:38:24.128Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4387/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 1071,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-12-31T18:38:24.182Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4387/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 7,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-12-31T18:38:25.294Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4387/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "4392",
          "timestamp": "2027-01-01T22:59:14.302Z",
          "startedAt": "2027-01-01T22:59:14.302Z",
          "duration": 1164,
          "activities": [
            {
              "name": "Alice disables synchronisation with Angular",
              "outcome": "SUCCESS",
              "duration": 20,
              "children": [],
              "type": "Interaction",
              "startedAt": "2027-01-01T22:59:14.317Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 12,
                "column": 24
              },
              "artifacts": [
                {
                  "path": "test-runs/4392/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-disables-synchronisation-with--9f32f42d7f.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice navigates to \"https://serenity-js.org\"",
              "outcome": "SUCCESS",
              "duration": 978,
              "children": [],
              "type": "Interaction",
              "startedAt": "2027-01-01T22:59:14.368Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 13,
                "column": 22
              },
              "artifacts": [
                {
                  "path": "test-runs/4392/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-navigates-to--https---serenity-59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            },
            {
              "name": "Alice ensures that <<current page>>.title() does include \"Serenity/JS\"",
              "outcome": "SUCCESS",
              "duration": 5,
              "children": [],
              "type": "Interaction",
              "startedAt": "2027-01-01T22:59:15.398Z",
              "location": {
                "path": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts",
                "line": 14,
                "column": 20
              },
              "artifacts": [
                {
                  "path": "test-runs/4392/serenity-js-mocha-protractor-template-1/screenshot-linux-chrome-129-0-6668-100-alice-ensures-that---current-page----59c8d4a215.png",
                  "type": "screenshot"
                }
              ]
            }
          ]
        }
      ],
      "cast": [
        {
          "name": "Alice",
          "abilities": [
            {
              "name": "PerformActivities"
            },
            {
              "name": "AnswerQuestions"
            },
            {
              "name": "RaiseErrors"
            },
            {
              "name": "ScheduleWork",
              "details": "{\"scheduler\":{\"clock\":{\"timeAdjustment\":{\"milliseconds\":0}},\"interactionTimeout\":{\"milliseconds\":5000}}}"
            },
            {
              "name": "BrowseTheWebWithProtractor"
            },
            {
              "name": "TakeNotes",
              "details": "{\"notepad\":{}}"
            },
            {
              "name": "CallAnApi",
              "details": "{\"baseURL\":\"http://localhost:3000\",\"headers\":{\"common\":{\"Accept\":\"application/json, text/plain, */*\"}},\"timeout\":10000}"
            }
          ]
        }
      ],
      "id": "/__w/serenity-js-mocha-protractor-template/serenity-js-mocha-protractor-template/spec/serenity-js_website.spec.ts:tells people what they're reading@serenity-js-mocha-protractor-template@chrome 129.0.6668.100@Linux"
    }
  ],
  "history": [
    {
      "timestamp": "2026-08-17T18:46:31.378Z",
      "duration": 1541,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4137",
      "slowest": 1541,
      "fastest": 1541,
      "average": 1541,
      "commit": "f3a57cef75bc70278a2384c55066550745cc58a1",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/32056437510",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-08-17T18:53:13.908Z",
      "duration": 850,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4142",
      "slowest": 850,
      "fastest": 850,
      "average": 850,
      "commit": "93d21ff5d2005c8d06548dae75b6d8985778dc92",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/32057151772",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-08-18T09:14:50.649Z",
      "duration": 1224,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4146",
      "slowest": 1224,
      "fastest": 1224,
      "average": 1224,
      "commit": "5512c297da3296f8491480e530ca35a4231e96f9",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/32120461568",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-08-18T09:15:16.840Z",
      "duration": 1282,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4147",
      "slowest": 1282,
      "fastest": 1282,
      "average": 1282,
      "commit": "e76f9b659a430446df4568a03638de140db0a7d4",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/32120489676",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-08-18T09:15:07.794Z",
      "duration": 769,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4148",
      "slowest": 769,
      "fastest": 769,
      "average": 769,
      "commit": "da6606d30fc78049e58fc7f99f53aff2754a5e55",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/32120510599",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-08-18T09:18:12.185Z",
      "duration": 980,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4151",
      "slowest": 980,
      "fastest": 980,
      "average": 980,
      "commit": "2e51fc2cb3ff716c35be26cf665b922e42345908",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/32120783858",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-08-18T10:36:39.393Z",
      "duration": 1097,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4153",
      "slowest": 1097,
      "fastest": 1097,
      "average": 1097,
      "commit": "b8debe092dbcf3c65e0907fe2590e7d5cb82bf1c",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/32127498002",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-08-20T11:16:13.662Z",
      "duration": 1120,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4156",
      "slowest": 1120,
      "fastest": 1120,
      "average": 1120,
      "commit": "a82b7872049ec6f1f194bcc11119d5d3364a33a4",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/32362891697",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-08-20T12:44:30.750Z",
      "duration": 1069,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4159",
      "slowest": 1069,
      "fastest": 1069,
      "average": 1069,
      "commit": "15920a9a8c51f03f4678247a1acae5cc689464a7",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/32370299809",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-08-21T04:48:10.009Z",
      "duration": 1529,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4162",
      "slowest": 1529,
      "fastest": 1529,
      "average": 1529,
      "commit": "ed3e3ba308944393b8ad4e7f79f06232a7b31eaa",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/32448141810",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-08-27T01:44:24.700Z",
      "duration": 1206,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4169",
      "slowest": 1206,
      "fastest": 1206,
      "average": 1206,
      "commit": "1fedb23df0e6e7205a67630bf3febadcd20aeaac",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/33030978958",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-08-27T11:31:21.898Z",
      "duration": 2352,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4172",
      "slowest": 2352,
      "fastest": 2352,
      "average": 2352,
      "commit": "cf58eb4838d66491e2e184610bd7c6e8ee9a00c8",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/33067611191",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-08-31T04:44:44.551Z",
      "duration": 713,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4176",
      "slowest": 713,
      "fastest": 713,
      "average": 713,
      "commit": "ec8cab5898d420a9389d724d1cbe33d62da0e8e7",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/33358095184",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-09-04T17:40:50.177Z",
      "duration": 1228,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4184",
      "slowest": 1228,
      "fastest": 1228,
      "average": 1228,
      "commit": "6aa4e9d8d492851a45decb2432ae9f1565af2fda",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/33901729879",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-09-10T03:10:43.525Z",
      "duration": 1633,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4193",
      "slowest": 1633,
      "fastest": 1633,
      "average": 1633,
      "commit": "cbcbf249f1203de10380099b1f2874b15bc4912d",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/34432228345",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-09-10T09:41:50.115Z",
      "duration": 886,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4196",
      "slowest": 886,
      "fastest": 886,
      "average": 886,
      "commit": "d40f49c14557753b24ecafbaaea1c96f60faefa3",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/34461951556",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-09-11T00:18:29.218Z",
      "duration": 1060,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4202",
      "slowest": 1060,
      "fastest": 1060,
      "average": 1060,
      "commit": "a43a18ff645fd8a24de158b8746a0fd66d0731df",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/34545203618",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-09-16T02:46:28.399Z",
      "duration": 1301,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4211",
      "slowest": 1301,
      "fastest": 1301,
      "average": 1301,
      "commit": "6b0857affb047522a0e418e899f38239c0b40a43",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/35049189827",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-09-16T04:39:20.351Z",
      "duration": 903,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4214",
      "slowest": 903,
      "fastest": 903,
      "average": 903,
      "commit": "d7f2ba4f3b7e8b15a0298c8883485c623e43972d",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/35056361253",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-09-19T06:11:44.119Z",
      "duration": 1099,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4221",
      "slowest": 1099,
      "fastest": 1099,
      "average": 1099,
      "commit": "712b0474f44adb55a7f07c2a7ec882a56545cdb4",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/35425893878",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-09-26T07:54:44.141Z",
      "duration": 924,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4230",
      "slowest": 924,
      "fastest": 924,
      "average": 924,
      "commit": "b01a3731dcbc6b622362cdde6159f38762cc9a3c",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/36228158369",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-10-02T05:12:24.324Z",
      "duration": 1606,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4238",
      "slowest": 1606,
      "fastest": 1606,
      "average": 1606,
      "commit": "3dec596421f7676fbb9b7abaa1c008172109eb7f",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/36967787556",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-10-08T07:48:52.619Z",
      "duration": 944,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4247",
      "slowest": 944,
      "fastest": 944,
      "average": 944,
      "commit": "396e1faa4c6ee670fb00fdfb87345f30926af7a2",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/37745554847",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-10-09T06:36:52.064Z",
      "duration": 1012,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4252",
      "slowest": 1012,
      "fastest": 1012,
      "average": 1012,
      "commit": "e629fdad881193d20cbc044f274a66f64034dfd6",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/37894250996",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-10-10T06:33:25.602Z",
      "duration": 1044,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4256",
      "slowest": 1044,
      "fastest": 1044,
      "average": 1044,
      "commit": "91916a82c57582fc8ae4c7ab4ae4512c40bd4790",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/38031240388",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-10-11T05:29:43.678Z",
      "duration": 1254,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4259",
      "slowest": 1254,
      "fastest": 1254,
      "average": 1254,
      "commit": "754903c47d144c9895f9cd827753a30b216e9742",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/38114856065",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-10-13T17:47:08.240Z",
      "duration": 918,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4265",
      "slowest": 918,
      "fastest": 918,
      "average": 918,
      "commit": "ff5ebc38a48e99d0c3aba924b000c72060eac081",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/38441187532",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-10-14T21:55:34.505Z",
      "duration": 1531,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4270",
      "slowest": 1531,
      "fastest": 1531,
      "average": 1531,
      "commit": "7134751af21c5d191c58a5e140d62a16331fc81e",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/38643675503",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-10-15T09:58:30.922Z",
      "duration": 1242,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4273",
      "slowest": 1242,
      "fastest": 1242,
      "average": 1242,
      "commit": "12b5c8fe4548e7c0fd89a25c1d5454da70df4a31",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/38716625305",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-10-21T18:10:41.623Z",
      "duration": 1129,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4281",
      "slowest": 1129,
      "fastest": 1129,
      "average": 1129,
      "commit": "2828c6a6f6638f9535b4ad416057ced3a3c97abb",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/39650048083",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-10-28T23:58:56.557Z",
      "duration": 1393,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4291",
      "slowest": 1393,
      "fastest": 1393,
      "average": 1393,
      "commit": "4d2d691c14435c2365d9cb25f339b88e530a2c6e",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/40790743907",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-10-29T08:57:28.237Z",
      "duration": 1295,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4296",
      "slowest": 1295,
      "fastest": 1295,
      "average": 1295,
      "commit": "b0f35c0211641c03295c867d56b4e8bc52b11417",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/40845728720",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-11-16T00:46:25.795Z",
      "duration": 1081,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4305",
      "slowest": 1081,
      "fastest": 1081,
      "average": 1081,
      "commit": "7544bfca3472ab396e9a7572deb449fdf1f44e17",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/43782207045",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-11-16T05:30:12.998Z",
      "duration": 2159,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4309",
      "slowest": 2159,
      "fastest": 2159,
      "average": 2159,
      "commit": "d253ff85a56eb35aa87d5ee6b38eb6917d72fcf5",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/43810497222",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-11-18T06:25:42.458Z",
      "duration": 2534,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4316",
      "slowest": 2534,
      "fastest": 2534,
      "average": 2534,
      "commit": "109b83e5a715322d1f26faae2743796f0f666d12",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/44251109252",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-11-23T07:23:56.417Z",
      "duration": 1398,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4322",
      "slowest": 1398,
      "fastest": 1398,
      "average": 1398,
      "commit": "3ccd881b7325468135ebffd53a78b1cb9013a44f",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/45130625959",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-11-26T01:35:34.587Z",
      "duration": 1044,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4332",
      "slowest": 1044,
      "fastest": 1044,
      "average": 1044,
      "commit": "ca172eeef089f8aa5b88de01840ea576f2dc73cb",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/45736660136",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-12-01T10:47:53.375Z",
      "duration": 956,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4343",
      "slowest": 956,
      "fastest": 956,
      "average": 956,
      "commit": "c7abe1276de41b6b5fb251c16ace7f96066dc917",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/46629977114",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-12-10T04:42:32.715Z",
      "duration": 1053,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4352",
      "slowest": 1053,
      "fastest": 1053,
      "average": 1053,
      "commit": "8d4d80a0dab52c0cbe22d392cd09028d00f393df",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/48473753226",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-12-11T04:39:04.002Z",
      "duration": 1086,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4357",
      "slowest": 1086,
      "fastest": 1086,
      "average": 1086,
      "commit": "bbfb3c84a67a77369d9db2486d4ed9dc53d7b83f",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/48714596685",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-12-16T19:30:51.766Z",
      "duration": 1013,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4366",
      "slowest": 1013,
      "fastest": 1013,
      "average": 1013,
      "commit": "8d3a9883b6367072116af3d77710a7d759592a55",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/49884890010",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-12-19T06:27:55.986Z",
      "duration": 1127,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4374",
      "slowest": 1127,
      "fastest": 1127,
      "average": 1127,
      "commit": "f687dd93429465fa60f50ebf0a7fda0b3b94e61e",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/50454268215",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-12-22T01:08:20.697Z",
      "duration": 934,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4378",
      "slowest": 934,
      "fastest": 934,
      "average": 934,
      "commit": "c8aea90ff35006f2816093039b6a37d480f339fe",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/50941549863",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-12-24T18:03:32.930Z",
      "duration": 1580,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4382",
      "slowest": 1580,
      "fastest": 1580,
      "average": 1580,
      "commit": "6e5f2eaa2949cf772e972b6cfb63fa461e857053",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/51639787637",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-12-31T18:38:24.099Z",
      "duration": 1257,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4387",
      "slowest": 1257,
      "fastest": 1257,
      "average": 1257,
      "commit": "cac1c2f1b3b6ef96ac894eea40db5552776bf708",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/53018346343",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2027-01-01T22:59:14.302Z",
      "duration": 1164,
      "outcomes": {
        "passed": 1,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "4392",
      "slowest": 1164,
      "fastest": 1164,
      "average": 1164,
      "commit": "3487f4d834b773758ad6f7e5df7c20c6d21acfeb",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/53212832796",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    }
  ],
  "tags": [
    {
      "type": "feature",
      "name": "serenity-js website",
      "scenarioCount": 1,
      "passed": 1,
      "failed": 0,
      "skipped": 0
    },
    {
      "type": "tag",
      "name": "wip",
      "scenarioCount": 1,
      "passed": 1,
      "failed": 0,
      "skipped": 0
    },
    {
      "type": "browser",
      "name": "chrome 129.0.6668.100",
      "scenarioCount": 1,
      "passed": 1,
      "failed": 0,
      "skipped": 0
    },
    {
      "type": "platform",
      "name": "Linux",
      "scenarioCount": 1,
      "passed": 1,
      "failed": 0,
      "skipped": 0
    },
    {
      "type": "module",
      "name": "serenity-js-mocha-protractor-template",
      "scenarioCount": 1,
      "passed": 1,
      "failed": 0,
      "skipped": 0
    }
  ],
  "inconsistentTests": [],
  "newFailures": [],
  "newPasses": [],
  "systemContext": {
    "nodeVersion": "v24.24.0",
    "os": {
      "name": "linux",
      "version": "7.0.0-1024-azure",
      "arch": "x64"
    },
    "serenityVersion": "3.50.1",
    "testRunner": {
      "name": "Mocha",
      "version": "12.0.3"
    },
    "browsers": [
      {
        "name": "chrome",
        "version": "129.0.6668.100"
      }
    ],
    "ci": {
      "provider": "GitHub Actions",
      "buildNumber": "4392",
      "branch": "main",
      "commit": "3487f4d834b773758ad6f7e5df7c20c6d21acfeb",
      "commitMessage": "chore(deps): update dependency tiny-types to ^2.2.1 (#1186)",
      "commitAuthor": "renovate[bot]",
      "jobUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template/actions/runs/53212832796",
      "workflow": "build",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-mocha-protractor-template",
      "triggeredBy": "renovate[bot]"
    },
    "projectName": "acceptance-tests",
    "packageManager": "npm"
  },
  "capabilities": {
    "type": "directory",
    "name": "spec",
    "outcomes": {
      "passed": 1,
      "failed": 0,
      "pending": 0,
      "skipped": 0,
      "compromised": 0,
      "error": 0
    },
    "scenarioCount": 1,
    "children": [
      {
        "type": "file",
        "name": "serenity-js_website",
        "outcomes": {
          "passed": 1,
          "failed": 0,
          "pending": 0,
          "skipped": 0,
          "compromised": 0,
          "error": 0
        },
        "scenarioCount": 1,
        "scenarios": [
          {
            "name": "tells people what they're reading",
            "outcome": "SUCCESS",
            "executionHistory": [
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS",
              "SUCCESS"
            ]
          }
        ],
        "score": {
          "confidence": 100,
          "passRate": 100,
          "completeness": 100,
          "consistency": 100
        }
      }
    ],
    "score": {
      "confidence": 100,
      "passRate": 100,
      "completeness": 100,
      "consistency": 100
    }
  },
  "specDirectory": "spec"
};
