window.__FIXED8_PATTERN_REPORT__ = {
  "generatedAt": "2027-01-01T21:20:48.287Z",
  "poolRule": "fixed-8-codes",
  "modes": [
    "fixed-block",
    "rolling-contiguous"
  ],
  "items": [
    {
      "source": "am",
      "year": "2020",
      "mode": "fixed-block",
      "poolSize": 8,
      "pool": [
        "04",
        "05",
        "23",
        "24",
        "30",
        "35",
        "39",
        "46"
      ],
      "totalWindows": 45,
      "coveredWindows": 43,
      "missCount": 2,
      "hitRate": 95.56,
      "fullCovered": false,
      "missWindows": [
        {
          "start": 131,
          "end": 135,
          "nums": [
            "07",
            "16",
            "17",
            "28",
            "48"
          ]
        },
        {
          "start": 171,
          "end": 175,
          "nums": [
            "08",
            "22",
            "36",
            "38",
            "44"
          ]
        }
      ],
      "phasePlan": {
        "phaseCount": 2,
        "fullCovered": true,
        "phases": [
          {
            "start": 131,
            "end": 265,
            "windowCount": 27,
            "pool": [
              "04",
              "05",
              "08",
              "14",
              "16",
              "21",
              "35",
              "39"
            ],
            "coveredWindows": 27
          },
          {
            "start": 266,
            "end": 355,
            "windowCount": 18,
            "pool": [
              "02",
              "05",
              "09",
              "24",
              "30",
              "35"
            ],
            "coveredWindows": 18
          }
        ]
      },
      "presetThreePhasePlan": {
        "phaseCount": 3,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 115,
            "windowCount": 0,
            "pool": [],
            "coveredWindows": 0,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 116,
            "end": 230,
            "windowCount": 20,
            "pool": [
              "04",
              "05",
              "08",
              "17",
              "24",
              "35",
              "37",
              "39"
            ],
            "coveredWindows": 20,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 231,
            "end": 365,
            "windowCount": 25,
            "pool": [
              "03",
              "04",
              "05",
              "24",
              "34",
              "39",
              "41",
              "46"
            ],
            "coveredWindows": 25,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          }
        ]
      },
      "walkForwardPlan": {
        "totalWindows": 43,
        "coveredWindows": 19,
        "missCount": 24,
        "hitRate": 44.19,
        "evaluations": [
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 136,
            "end": 140,
            "basisStart": 131,
            "basisEnd": 135,
            "basisWindowCount": 1,
            "pool": [
              "07"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 141,
            "end": 145,
            "basisStart": 131,
            "basisEnd": 140,
            "basisWindowCount": 2,
            "pool": [
              "16"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 146,
            "end": 150,
            "basisStart": 131,
            "basisEnd": 145,
            "basisWindowCount": 3,
            "pool": [
              "07",
              "11"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 151,
            "end": 155,
            "basisStart": 131,
            "basisEnd": 150,
            "basisWindowCount": 4,
            "pool": [
              "04",
              "16"
            ],
            "hits": [
              "16"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 156,
            "end": 160,
            "basisStart": 131,
            "basisEnd": 155,
            "basisWindowCount": 5,
            "pool": [
              "04",
              "16"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 161,
            "end": 165,
            "basisStart": 131,
            "basisEnd": 160,
            "basisWindowCount": 6,
            "pool": [
              "04",
              "14",
              "16"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 166,
            "end": 170,
            "basisStart": 131,
            "basisEnd": 165,
            "basisWindowCount": 7,
            "pool": [
              "04",
              "05",
              "14",
              "16"
            ],
            "hits": [
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 171,
            "end": 175,
            "basisStart": 131,
            "basisEnd": 170,
            "basisWindowCount": 8,
            "pool": [
              "04",
              "05",
              "14",
              "16"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 176,
            "end": 180,
            "basisStart": 131,
            "basisEnd": 175,
            "basisWindowCount": 9,
            "pool": [
              "04",
              "05",
              "08",
              "14",
              "16"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 181,
            "end": 185,
            "basisStart": 131,
            "basisEnd": 180,
            "basisWindowCount": 10,
            "pool": [
              "01",
              "04",
              "05",
              "08",
              "14",
              "16"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 186,
            "end": 190,
            "basisStart": 131,
            "basisEnd": 185,
            "basisWindowCount": 11,
            "pool": [
              "04",
              "05",
              "08",
              "14",
              "16",
              "39"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 191,
            "end": 195,
            "basisStart": 131,
            "basisEnd": 190,
            "basisWindowCount": 12,
            "pool": [
              "05",
              "10",
              "14",
              "16",
              "22",
              "39"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 196,
            "end": 200,
            "basisStart": 131,
            "basisEnd": 195,
            "basisWindowCount": 13,
            "pool": [
              "01",
              "05",
              "06",
              "10",
              "14",
              "16",
              "38"
            ],
            "hits": [
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 201,
            "end": 205,
            "basisStart": 131,
            "basisEnd": 200,
            "basisWindowCount": 14,
            "pool": [
              "04",
              "05",
              "08",
              "10",
              "14",
              "16",
              "39"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 206,
            "end": 210,
            "basisStart": 131,
            "basisEnd": 205,
            "basisWindowCount": 15,
            "pool": [
              "04",
              "08",
              "10",
              "14",
              "16",
              "30",
              "39"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 211,
            "end": 215,
            "basisStart": 131,
            "basisEnd": 210,
            "basisWindowCount": 16,
            "pool": [
              "04",
              "05",
              "08",
              "14",
              "16",
              "35",
              "39"
            ],
            "hits": [
              "35"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 216,
            "end": 220,
            "basisStart": 131,
            "basisEnd": 215,
            "basisWindowCount": 17,
            "pool": [
              "04",
              "05",
              "08",
              "14",
              "16",
              "35",
              "39"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 221,
            "end": 225,
            "basisStart": 131,
            "basisEnd": 220,
            "basisWindowCount": 18,
            "pool": [
              "04",
              "05",
              "08",
              "14",
              "16",
              "21",
              "35",
              "39"
            ],
            "hits": [
              "05",
              "08",
              "35"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 226,
            "end": 230,
            "basisStart": 131,
            "basisEnd": 225,
            "basisWindowCount": 19,
            "pool": [
              "04",
              "05",
              "08",
              "14",
              "16",
              "21",
              "35",
              "39"
            ],
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 236,
            "end": 240,
            "basisStart": 231,
            "basisEnd": 235,
            "basisWindowCount": 1,
            "pool": [
              "04"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 241,
            "end": 245,
            "basisStart": 231,
            "basisEnd": 240,
            "basisWindowCount": 2,
            "pool": [
              "04",
              "05"
            ],
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 246,
            "end": 250,
            "basisStart": 231,
            "basisEnd": 245,
            "basisWindowCount": 3,
            "pool": [
              "04",
              "05"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 251,
            "end": 255,
            "basisStart": 231,
            "basisEnd": 250,
            "basisWindowCount": 4,
            "pool": [
              "05",
              "21"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 256,
            "end": 260,
            "basisStart": 231,
            "basisEnd": 255,
            "basisWindowCount": 5,
            "pool": [
              "05",
              "16",
              "21"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 261,
            "end": 265,
            "basisStart": 231,
            "basisEnd": 260,
            "basisWindowCount": 6,
            "pool": [
              "04",
              "05",
              "16",
              "21"
            ],
            "hits": [
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 266,
            "end": 270,
            "basisStart": 231,
            "basisEnd": 265,
            "basisWindowCount": 7,
            "pool": [
              "04",
              "05",
              "16",
              "21"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 271,
            "end": 275,
            "basisStart": 231,
            "basisEnd": 270,
            "basisWindowCount": 8,
            "pool": [
              "04",
              "05",
              "16",
              "46"
            ],
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 276,
            "end": 280,
            "basisStart": 231,
            "basisEnd": 275,
            "basisWindowCount": 9,
            "pool": [
              "04",
              "05",
              "16",
              "46"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 281,
            "end": 285,
            "basisStart": 231,
            "basisEnd": 280,
            "basisWindowCount": 10,
            "pool": [
              "04",
              "05",
              "16",
              "28",
              "46"
            ],
            "hits": [
              "46"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 286,
            "end": 290,
            "basisStart": 231,
            "basisEnd": 285,
            "basisWindowCount": 11,
            "pool": [
              "04",
              "05",
              "16",
              "28",
              "46"
            ],
            "hits": [
              "16"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 291,
            "end": 295,
            "basisStart": 231,
            "basisEnd": 290,
            "basisWindowCount": 12,
            "pool": [
              "03",
              "04",
              "05",
              "16",
              "28",
              "46"
            ],
            "hits": [
              "46"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 296,
            "end": 300,
            "basisStart": 231,
            "basisEnd": 295,
            "basisWindowCount": 13,
            "pool": [
              "04",
              "05",
              "16",
              "28",
              "46"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 301,
            "end": 305,
            "basisStart": 231,
            "basisEnd": 300,
            "basisWindowCount": 14,
            "pool": [
              "04",
              "05",
              "09",
              "16",
              "28",
              "46"
            ],
            "hits": [
              "46"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 306,
            "end": 310,
            "basisStart": 231,
            "basisEnd": 305,
            "basisWindowCount": 15,
            "pool": [
              "04",
              "05",
              "09",
              "16",
              "28",
              "46"
            ],
            "hits": [
              "46"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 311,
            "end": 315,
            "basisStart": 231,
            "basisEnd": 310,
            "basisWindowCount": 16,
            "pool": [
              "04",
              "05",
              "09",
              "16",
              "28",
              "46"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 316,
            "end": 320,
            "basisStart": 231,
            "basisEnd": 315,
            "basisWindowCount": 17,
            "pool": [
              "04",
              "05",
              "09",
              "28",
              "39",
              "46"
            ],
            "hits": [
              "05",
              "39"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 321,
            "end": 325,
            "basisStart": 231,
            "basisEnd": 320,
            "basisWindowCount": 18,
            "pool": [
              "04",
              "05",
              "09",
              "28",
              "39",
              "46"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 326,
            "end": 330,
            "basisStart": 231,
            "basisEnd": 325,
            "basisWindowCount": 19,
            "pool": [
              "04",
              "05",
              "09",
              "39",
              "41",
              "46"
            ],
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 331,
            "end": 335,
            "basisStart": 231,
            "basisEnd": 330,
            "basisWindowCount": 20,
            "pool": [
              "04",
              "05",
              "09",
              "39",
              "41",
              "46"
            ],
            "hits": [
              "09",
              "39"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 336,
            "end": 340,
            "basisStart": 231,
            "basisEnd": 335,
            "basisWindowCount": 21,
            "pool": [
              "04",
              "05",
              "09",
              "39",
              "41",
              "46"
            ],
            "hits": [
              "41"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 341,
            "end": 345,
            "basisStart": 231,
            "basisEnd": 340,
            "basisWindowCount": 22,
            "pool": [
              "02",
              "03",
              "04",
              "05",
              "09",
              "28",
              "30",
              "46"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 346,
            "end": 350,
            "basisStart": 231,
            "basisEnd": 345,
            "basisWindowCount": 23,
            "pool": [
              "04",
              "05",
              "09",
              "39",
              "41",
              "46"
            ],
            "hits": [
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 351,
            "end": 355,
            "basisStart": 231,
            "basisEnd": 350,
            "basisWindowCount": 24,
            "pool": [
              "04",
              "05",
              "09",
              "39",
              "41",
              "46"
            ],
            "hits": [],
            "covered": false
          }
        ]
      },
      "crossYearWalkForwardPlan": {
        "totalWindows": 43,
        "coveredWindows": 26,
        "missCount": 17,
        "hitRate": 60.47,
        "evaluations": [
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 136,
            "end": 140,
            "pool": [
              "07",
              "16",
              "17",
              "28",
              "48"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 1,
              "currentBasisStart": 131,
              "currentBasisEnd": 135
            },
            "hits": [
              "16"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 141,
            "end": 145,
            "pool": [
              "07",
              "11",
              "16",
              "17",
              "24",
              "26",
              "28",
              "47"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 2,
              "currentBasisStart": 131,
              "currentBasisEnd": 140
            },
            "hits": [
              "11"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 146,
            "end": 150,
            "pool": [
              "04",
              "06",
              "07",
              "11",
              "16",
              "17",
              "22",
              "24"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 3,
              "currentBasisStart": 131,
              "currentBasisEnd": 145
            },
            "hits": [
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 151,
            "end": 155,
            "pool": [
              "04",
              "06",
              "07",
              "10",
              "11",
              "16",
              "26",
              "48"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 4,
              "currentBasisStart": 131,
              "currentBasisEnd": 150
            },
            "hits": [
              "16"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 156,
            "end": 160,
            "pool": [
              "04",
              "06",
              "07",
              "11",
              "16",
              "24",
              "26",
              "48"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 5,
              "currentBasisStart": 131,
              "currentBasisEnd": 155
            },
            "hits": [
              "24"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 161,
            "end": 165,
            "pool": [
              "04",
              "06",
              "11",
              "14",
              "16",
              "24",
              "26",
              "48"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 6,
              "currentBasisStart": 131,
              "currentBasisEnd": 160
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 166,
            "end": 170,
            "pool": [
              "04",
              "05",
              "11",
              "14",
              "16",
              "24",
              "26",
              "27"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 7,
              "currentBasisStart": 131,
              "currentBasisEnd": 165
            },
            "hits": [
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 171,
            "end": 175,
            "pool": [
              "04",
              "05",
              "06",
              "10",
              "11",
              "14",
              "16",
              "24"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 8,
              "currentBasisStart": 131,
              "currentBasisEnd": 170
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 176,
            "end": 180,
            "pool": [
              "04",
              "05",
              "06",
              "08",
              "10",
              "14",
              "16",
              "24"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 9,
              "currentBasisStart": 131,
              "currentBasisEnd": 175
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 181,
            "end": 185,
            "pool": [
              "01",
              "04",
              "05",
              "08",
              "14",
              "16",
              "24",
              "26"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 10,
              "currentBasisStart": 131,
              "currentBasisEnd": 180
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 186,
            "end": 190,
            "pool": [
              "04",
              "05",
              "08",
              "14",
              "16",
              "24",
              "26",
              "39"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 11,
              "currentBasisStart": 131,
              "currentBasisEnd": 185
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 191,
            "end": 195,
            "pool": [
              "05",
              "10",
              "14",
              "16",
              "22",
              "24",
              "26",
              "39"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 12,
              "currentBasisStart": 131,
              "currentBasisEnd": 190
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 196,
            "end": 200,
            "pool": [
              "01",
              "05",
              "06",
              "10",
              "14",
              "16",
              "24",
              "38"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 13,
              "currentBasisStart": 131,
              "currentBasisEnd": 195
            },
            "hits": [
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 201,
            "end": 205,
            "pool": [
              "04",
              "05",
              "06",
              "08",
              "10",
              "14",
              "16",
              "39"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 14,
              "currentBasisStart": 131,
              "currentBasisEnd": 200
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 206,
            "end": 210,
            "pool": [
              "04",
              "06",
              "08",
              "10",
              "14",
              "16",
              "30",
              "39"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 15,
              "currentBasisStart": 131,
              "currentBasisEnd": 205
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 211,
            "end": 215,
            "pool": [
              "04",
              "05",
              "06",
              "08",
              "14",
              "16",
              "35",
              "39"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 16,
              "currentBasisStart": 131,
              "currentBasisEnd": 210
            },
            "hits": [
              "35"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 216,
            "end": 220,
            "pool": [
              "04",
              "05",
              "08",
              "14",
              "16",
              "35",
              "39",
              "48"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 17,
              "currentBasisStart": 131,
              "currentBasisEnd": 215
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 221,
            "end": 225,
            "pool": [
              "04",
              "05",
              "08",
              "14",
              "16",
              "21",
              "35",
              "39"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 18,
              "currentBasisStart": 131,
              "currentBasisEnd": 220
            },
            "hits": [
              "05",
              "08",
              "35"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 226,
            "end": 230,
            "pool": [
              "04",
              "05",
              "08",
              "14",
              "16",
              "21",
              "35",
              "39"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 19,
              "currentBasisStart": 131,
              "currentBasisEnd": 225
            },
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 236,
            "end": 240,
            "pool": [
              "04",
              "21",
              "28",
              "43",
              "45"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 1,
              "currentBasisStart": 231,
              "currentBasisEnd": 235
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 241,
            "end": 245,
            "pool": [
              "04",
              "05",
              "11",
              "18",
              "19",
              "21",
              "28",
              "43"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 2,
              "currentBasisStart": 231,
              "currentBasisEnd": 240
            },
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 246,
            "end": 250,
            "pool": [
              "04",
              "05",
              "11",
              "18",
              "19",
              "21",
              "26",
              "28"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 3,
              "currentBasisStart": 231,
              "currentBasisEnd": 245
            },
            "hits": [
              "21"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 251,
            "end": 255,
            "pool": [
              "04",
              "05",
              "11",
              "18",
              "19",
              "21",
              "22",
              "26"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 4,
              "currentBasisStart": 231,
              "currentBasisEnd": 250
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 256,
            "end": 260,
            "pool": [
              "04",
              "05",
              "11",
              "16",
              "18",
              "19",
              "21",
              "22"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 5,
              "currentBasisStart": 231,
              "currentBasisEnd": 255
            },
            "hits": [
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 261,
            "end": 265,
            "pool": [
              "03",
              "04",
              "05",
              "07",
              "11",
              "16",
              "18",
              "21"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 6,
              "currentBasisStart": 231,
              "currentBasisEnd": 260
            },
            "hits": [
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 266,
            "end": 270,
            "pool": [
              "03",
              "04",
              "05",
              "07",
              "08",
              "16",
              "19",
              "21"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 7,
              "currentBasisStart": 231,
              "currentBasisEnd": 265
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 271,
            "end": 275,
            "pool": [
              "01",
              "04",
              "05",
              "16",
              "18",
              "19",
              "21",
              "46"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 8,
              "currentBasisStart": 231,
              "currentBasisEnd": 270
            },
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 276,
            "end": 280,
            "pool": [
              "04",
              "05",
              "16",
              "18",
              "19",
              "21",
              "28",
              "46"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 9,
              "currentBasisStart": 231,
              "currentBasisEnd": 275
            },
            "hits": [
              "28"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 281,
            "end": 285,
            "pool": [
              "04",
              "05",
              "16",
              "18",
              "19",
              "28",
              "31",
              "46"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 10,
              "currentBasisStart": 231,
              "currentBasisEnd": 280
            },
            "hits": [
              "19",
              "46"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 286,
            "end": 290,
            "pool": [
              "03",
              "04",
              "05",
              "16",
              "19",
              "28",
              "31",
              "46"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 11,
              "currentBasisStart": 231,
              "currentBasisEnd": 285
            },
            "hits": [
              "03",
              "16"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 291,
            "end": 295,
            "pool": [
              "03",
              "04",
              "05",
              "16",
              "19",
              "28",
              "31",
              "46"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 12,
              "currentBasisStart": 231,
              "currentBasisEnd": 290
            },
            "hits": [
              "46"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 296,
            "end": 300,
            "pool": [
              "03",
              "04",
              "05",
              "16",
              "19",
              "28",
              "31",
              "46"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 13,
              "currentBasisStart": 231,
              "currentBasisEnd": 295
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 301,
            "end": 305,
            "pool": [
              "03",
              "04",
              "05",
              "09",
              "16",
              "19",
              "28",
              "46"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 14,
              "currentBasisStart": 231,
              "currentBasisEnd": 300
            },
            "hits": [
              "46"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 306,
            "end": 310,
            "pool": [
              "03",
              "04",
              "05",
              "09",
              "16",
              "19",
              "28",
              "46"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 15,
              "currentBasisStart": 231,
              "currentBasisEnd": 305
            },
            "hits": [
              "46"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 311,
            "end": 315,
            "pool": [
              "03",
              "04",
              "05",
              "09",
              "16",
              "19",
              "28",
              "46"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 16,
              "currentBasisStart": 231,
              "currentBasisEnd": 310
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 316,
            "end": 320,
            "pool": [
              "03",
              "04",
              "05",
              "09",
              "19",
              "28",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 17,
              "currentBasisStart": 231,
              "currentBasisEnd": 315
            },
            "hits": [
              "05",
              "39"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 321,
            "end": 325,
            "pool": [
              "01",
              "03",
              "04",
              "05",
              "09",
              "28",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 18,
              "currentBasisStart": 231,
              "currentBasisEnd": 320
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 326,
            "end": 330,
            "pool": [
              "01",
              "03",
              "04",
              "05",
              "09",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 19,
              "currentBasisStart": 231,
              "currentBasisEnd": 325
            },
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 331,
            "end": 335,
            "pool": [
              "01",
              "03",
              "04",
              "05",
              "09",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 20,
              "currentBasisStart": 231,
              "currentBasisEnd": 330
            },
            "hits": [
              "03",
              "09",
              "39"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 336,
            "end": 340,
            "pool": [
              "03",
              "04",
              "05",
              "09",
              "24",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 21,
              "currentBasisStart": 231,
              "currentBasisEnd": 335
            },
            "hits": [
              "03",
              "41"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 341,
            "end": 345,
            "pool": [
              "02",
              "03",
              "04",
              "05",
              "09",
              "28",
              "30",
              "46"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 22,
              "currentBasisStart": 231,
              "currentBasisEnd": 340
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 346,
            "end": 350,
            "pool": [
              "03",
              "04",
              "05",
              "09",
              "24",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 23,
              "currentBasisStart": 231,
              "currentBasisEnd": 345
            },
            "hits": [
              "09",
              "24"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 351,
            "end": 355,
            "pool": [
              "03",
              "04",
              "05",
              "09",
              "24",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 24,
              "currentBasisStart": 231,
              "currentBasisEnd": 350
            },
            "hits": [],
            "covered": false
          }
        ]
      },
      "currentWindow": {
        "start": 356,
        "end": 360,
        "count": 0,
        "expected": 5,
        "basisStart": 231,
        "basisEnd": 355,
        "basisWindowCount": 25,
        "pool": [
          "03",
          "04",
          "05",
          "24",
          "34",
          "39",
          "41",
          "46"
        ],
        "crossYearPool": {
          "phase": {
            "start": 231,
            "end": 365
          },
          "pool": [
            "03",
            "04",
            "05",
            "24",
            "34",
            "39",
            "41",
            "46"
          ],
          "basis": {
            "historyYearCount": 0,
            "currentWindowCount": 25,
            "currentBasisStart": 231,
            "currentBasisEnd": 355
          }
        },
        "recommendedPool": [
          "03",
          "04",
          "05",
          "24",
          "34",
          "39",
          "41",
          "46"
        ],
        "recommendationMode": "same-year-stage",
        "comparePools": {
          "sameYearOnly": [],
          "crossYearOnly": [],
          "intersection": [
            "03",
            "04",
            "05",
            "24",
            "34",
            "39",
            "41",
            "46"
          ]
        },
        "tracking": {
          "status": "watch-current-window",
          "rule": "fixed-8-same-year-stage",
          "noChangeBeforeWindowEnd": true,
          "recalcWhen": "completed-window-miss",
          "stageDecayWhen": "two-completed-window-misses",
          "completedMissStreak": 0
        },
        "hits": [],
        "covered": false,
        "remainingDraws": 5,
        "nextAction": "watch-current-window",
        "switchSignal": "no-current-draws"
      }
    },
    {
      "source": "am",
      "year": "2020",
      "mode": "rolling-contiguous",
      "poolSize": 8,
      "pool": [
        "04",
        "05",
        "23",
        "26",
        "35",
        "36",
        "39",
        "46"
      ],
      "totalWindows": 222,
      "coveredWindows": 202,
      "missCount": 20,
      "hitRate": 90.99,
      "fullCovered": false,
      "missWindows": [
        {
          "start": 130,
          "end": 134,
          "nums": [
            "07",
            "16",
            "17",
            "28",
            "48"
          ]
        },
        {
          "start": 131,
          "end": 135,
          "nums": [
            "07",
            "16",
            "17",
            "28",
            "48"
          ]
        },
        {
          "start": 132,
          "end": 136,
          "nums": [
            "07",
            "16",
            "17",
            "47",
            "48"
          ]
        },
        {
          "start": 138,
          "end": 142,
          "nums": [
            "06",
            "11",
            "16",
            "22",
            "24"
          ]
        },
        {
          "start": 139,
          "end": 143,
          "nums": [
            "06",
            "11",
            "16",
            "22",
            "27"
          ]
        },
        {
          "start": 140,
          "end": 144,
          "nums": [
            "06",
            "11",
            "16",
            "22",
            "27"
          ]
        },
        {
          "start": 155,
          "end": 159,
          "nums": [
            "14",
            "21",
            "24",
            "33"
          ]
        },
        {
          "start": 156,
          "end": 160,
          "nums": [
            "14",
            "24",
            "33",
            "43"
          ]
        },
        {
          "start": 162,
          "end": 166,
          "nums": [
            "27",
            "28",
            "30",
            "34"
          ]
        },
        {
          "start": 252,
          "end": 256,
          "nums": [
            "07",
            "16",
            "27",
            "30",
            "37"
          ]
        },
        {
          "start": 262,
          "end": 266,
          "nums": [
            "08",
            "19",
            "38"
          ]
        },
        {
          "start": 268,
          "end": 272,
          "nums": [
            "01",
            "09",
            "18",
            "31",
            "41"
          ]
        },
        {
          "start": 269,
          "end": 273,
          "nums": [
            "01",
            "09",
            "31",
            "41"
          ]
        },
        {
          "start": 270,
          "end": 274,
          "nums": [
            "01",
            "28",
            "31",
            "41"
          ]
        },
        {
          "start": 293,
          "end": 297,
          "nums": [
            "09",
            "15",
            "24",
            "25"
          ]
        },
        {
          "start": 322,
          "end": 326,
          "nums": [
            "20",
            "25",
            "29",
            "30",
            "41"
          ]
        },
        {
          "start": 328,
          "end": 332,
          "nums": [
            "03",
            "25",
            "32",
            "34",
            "49"
          ]
        },
        {
          "start": 337,
          "end": 341,
          "nums": [
            "03",
            "07",
            "12",
            "15",
            "41"
          ]
        },
        {
          "start": 345,
          "end": 349,
          "nums": [
            "09",
            "13",
            "24",
            "48"
          ]
        },
        {
          "start": 346,
          "end": 350,
          "nums": [
            "09",
            "13",
            "24",
            "48"
          ]
        }
      ],
      "phasePlan": null,
      "presetThreePhasePlan": null,
      "walkForwardPlan": null,
      "crossYearWalkForwardPlan": null,
      "currentWindow": null
    },
    {
      "source": "am",
      "year": "2021",
      "mode": "fixed-block",
      "poolSize": 8,
      "pool": [
        "02",
        "14",
        "22",
        "28",
        "30",
        "33",
        "37",
        "39"
      ],
      "totalWindows": 73,
      "coveredWindows": 65,
      "missCount": 8,
      "hitRate": 89.04,
      "fullCovered": false,
      "missWindows": [
        {
          "start": 71,
          "end": 75,
          "nums": [
            "03",
            "21",
            "23",
            "26",
            "49"
          ]
        },
        {
          "start": 86,
          "end": 90,
          "nums": [
            "08",
            "10",
            "15",
            "18",
            "49"
          ]
        },
        {
          "start": 91,
          "end": 95,
          "nums": [
            "12",
            "13",
            "20",
            "23"
          ]
        },
        {
          "start": 121,
          "end": 125,
          "nums": [
            "01",
            "04",
            "31",
            "45",
            "47"
          ]
        },
        {
          "start": 171,
          "end": 175,
          "nums": [
            "09",
            "12",
            "34",
            "41"
          ]
        },
        {
          "start": 231,
          "end": 235,
          "nums": [
            "05",
            "09",
            "15",
            "45",
            "47"
          ]
        },
        {
          "start": 306,
          "end": 310,
          "nums": [
            "05",
            "11",
            "19",
            "35",
            "47"
          ]
        },
        {
          "start": 311,
          "end": 315,
          "nums": [
            "06",
            "17",
            "25",
            "41",
            "45"
          ]
        }
      ],
      "phasePlan": {
        "phaseCount": 4,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 115,
            "windowCount": 23,
            "pool": [
              "03",
              "08",
              "09",
              "10",
              "11",
              "12",
              "14",
              "17"
            ],
            "coveredWindows": 23
          },
          {
            "start": 116,
            "end": 225,
            "windowCount": 22,
            "pool": [
              "01",
              "03",
              "07",
              "09",
              "28",
              "36",
              "39",
              "49"
            ],
            "coveredWindows": 22
          },
          {
            "start": 226,
            "end": 335,
            "windowCount": 22,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "11",
              "14",
              "37",
              "43"
            ],
            "coveredWindows": 22
          },
          {
            "start": 336,
            "end": 365,
            "windowCount": 6,
            "pool": [
              "08",
              "17",
              "18",
              "39"
            ],
            "coveredWindows": 6
          }
        ]
      },
      "presetThreePhasePlan": {
        "phaseCount": 3,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 115,
            "windowCount": 23,
            "pool": [
              "03",
              "08",
              "09",
              "14",
              "16",
              "23",
              "33",
              "49"
            ],
            "coveredWindows": 23,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 116,
            "end": 230,
            "windowCount": 23,
            "pool": [
              "01",
              "04",
              "12",
              "14",
              "36",
              "39",
              "48",
              "49"
            ],
            "coveredWindows": 23,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 231,
            "end": 365,
            "windowCount": 27,
            "pool": [
              "08",
              "19",
              "25",
              "37",
              "39",
              "44",
              "45",
              "46"
            ],
            "coveredWindows": 27,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          }
        ]
      },
      "walkForwardPlan": {
        "totalWindows": 70,
        "coveredWindows": 28,
        "missCount": 42,
        "hitRate": 40,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "basisStart": 1,
            "basisEnd": 5,
            "basisWindowCount": 1,
            "pool": [
              "02"
            ],
            "hits": [
              "02"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "basisStart": 1,
            "basisEnd": 10,
            "basisWindowCount": 2,
            "pool": [
              "02"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "basisStart": 1,
            "basisEnd": 15,
            "basisWindowCount": 3,
            "pool": [
              "01",
              "02"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "basisStart": 1,
            "basisEnd": 20,
            "basisWindowCount": 4,
            "pool": [
              "01",
              "02",
              "07"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "basisStart": 1,
            "basisEnd": 25,
            "basisWindowCount": 5,
            "pool": [
              "02",
              "07",
              "17"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 31,
            "end": 35,
            "basisStart": 1,
            "basisEnd": 30,
            "basisWindowCount": 6,
            "pool": [
              "08",
              "09",
              "11"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 36,
            "end": 40,
            "basisStart": 1,
            "basisEnd": 35,
            "basisWindowCount": 7,
            "pool": [
              "02",
              "03",
              "08",
              "11"
            ],
            "hits": [
              "11"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 41,
            "end": 45,
            "basisStart": 1,
            "basisEnd": 40,
            "basisWindowCount": 8,
            "pool": [
              "02",
              "03",
              "08",
              "11"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 46,
            "end": 50,
            "basisStart": 1,
            "basisEnd": 45,
            "basisWindowCount": 9,
            "pool": [
              "02",
              "03",
              "08",
              "11",
              "14"
            ],
            "hits": [
              "11"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 51,
            "end": 55,
            "basisStart": 1,
            "basisEnd": 50,
            "basisWindowCount": 10,
            "pool": [
              "01",
              "02",
              "21",
              "33"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 56,
            "end": 60,
            "basisStart": 1,
            "basisEnd": 55,
            "basisWindowCount": 11,
            "pool": [
              "01",
              "02",
              "17",
              "21",
              "33"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 61,
            "end": 65,
            "basisStart": 1,
            "basisEnd": 60,
            "basisWindowCount": 12,
            "pool": [
              "02",
              "03",
              "08",
              "11",
              "31"
            ],
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 66,
            "end": 70,
            "basisStart": 1,
            "basisEnd": 65,
            "basisWindowCount": 13,
            "pool": [
              "02",
              "03",
              "08",
              "11",
              "31"
            ],
            "hits": [
              "31"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 71,
            "end": 75,
            "basisStart": 1,
            "basisEnd": 70,
            "basisWindowCount": 14,
            "pool": [
              "02",
              "03",
              "08",
              "11",
              "31"
            ],
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 76,
            "end": 80,
            "basisStart": 1,
            "basisEnd": 75,
            "basisWindowCount": 15,
            "pool": [
              "02",
              "03",
              "08",
              "11",
              "31"
            ],
            "hits": [
              "02",
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 81,
            "end": 85,
            "basisStart": 1,
            "basisEnd": 80,
            "basisWindowCount": 16,
            "pool": [
              "02",
              "03",
              "08",
              "11",
              "31"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 86,
            "end": 90,
            "basisStart": 1,
            "basisEnd": 85,
            "basisWindowCount": 17,
            "pool": [
              "03",
              "08",
              "11",
              "31",
              "41"
            ],
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 91,
            "end": 95,
            "basisStart": 1,
            "basisEnd": 90,
            "basisWindowCount": 18,
            "pool": [
              "03",
              "08",
              "11",
              "31",
              "41"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 96,
            "end": 100,
            "basisStart": 1,
            "basisEnd": 95,
            "basisWindowCount": 19,
            "pool": [
              "03",
              "08",
              "11",
              "12",
              "31",
              "41"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 101,
            "end": 105,
            "basisStart": 1,
            "basisEnd": 100,
            "basisWindowCount": 20,
            "pool": [
              "02",
              "03",
              "05",
              "08",
              "11",
              "12",
              "31"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 106,
            "end": 110,
            "basisStart": 1,
            "basisEnd": 105,
            "basisWindowCount": 21,
            "pool": [
              "02",
              "03",
              "08",
              "10",
              "11",
              "12",
              "14",
              "17"
            ],
            "hits": [
              "08",
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 111,
            "end": 115,
            "basisStart": 1,
            "basisEnd": 110,
            "basisWindowCount": 22,
            "pool": [
              "02",
              "03",
              "08",
              "10",
              "11",
              "12",
              "14",
              "17"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 121,
            "end": 125,
            "basisStart": 116,
            "basisEnd": 120,
            "basisWindowCount": 1,
            "pool": [
              "22"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 126,
            "end": 130,
            "basisStart": 116,
            "basisEnd": 125,
            "basisWindowCount": 2,
            "pool": [
              "01",
              "22"
            ],
            "hits": [
              "01"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 131,
            "end": 135,
            "basisStart": 116,
            "basisEnd": 130,
            "basisWindowCount": 3,
            "pool": [
              "01",
              "22"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 136,
            "end": 140,
            "basisStart": 116,
            "basisEnd": 135,
            "basisWindowCount": 4,
            "pool": [
              "01",
              "48"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 141,
            "end": 145,
            "basisStart": 116,
            "basisEnd": 140,
            "basisWindowCount": 5,
            "pool": [
              "01",
              "32",
              "48"
            ],
            "hits": [
              "48"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 146,
            "end": 150,
            "basisStart": 116,
            "basisEnd": 145,
            "basisWindowCount": 6,
            "pool": [
              "22",
              "31",
              "38"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 151,
            "end": 155,
            "basisStart": 116,
            "basisEnd": 150,
            "basisWindowCount": 7,
            "pool": [
              "31",
              "35",
              "38"
            ],
            "hits": [
              "31"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 156,
            "end": 160,
            "basisStart": 116,
            "basisEnd": 155,
            "basisWindowCount": 8,
            "pool": [
              "31",
              "35",
              "38"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 161,
            "end": 165,
            "basisStart": 116,
            "basisEnd": 160,
            "basisWindowCount": 9,
            "pool": [
              "02",
              "27",
              "31",
              "38"
            ],
            "hits": [
              "02"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 166,
            "end": 170,
            "basisStart": 116,
            "basisEnd": 165,
            "basisWindowCount": 10,
            "pool": [
              "02",
              "27",
              "31",
              "38"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 171,
            "end": 175,
            "basisStart": 116,
            "basisEnd": 170,
            "basisWindowCount": 11,
            "pool": [
              "02",
              "11",
              "27",
              "31",
              "38"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 176,
            "end": 180,
            "basisStart": 116,
            "basisEnd": 175,
            "basisWindowCount": 12,
            "pool": [
              "02",
              "09",
              "11",
              "27",
              "31",
              "38"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 181,
            "end": 185,
            "basisStart": 116,
            "basisEnd": 180,
            "basisWindowCount": 13,
            "pool": [
              "02",
              "04",
              "09",
              "11",
              "27",
              "31",
              "38"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 186,
            "end": 190,
            "basisStart": 116,
            "basisEnd": 185,
            "basisWindowCount": 14,
            "pool": [
              "01",
              "02",
              "09",
              "11",
              "27",
              "31",
              "49"
            ],
            "hits": [
              "01",
              "02"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 191,
            "end": 195,
            "basisStart": 116,
            "basisEnd": 190,
            "basisWindowCount": 15,
            "pool": [
              "01",
              "03",
              "09",
              "11",
              "48",
              "49"
            ],
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 196,
            "end": 200,
            "basisStart": 116,
            "basisEnd": 195,
            "basisWindowCount": 16,
            "pool": [
              "01",
              "03",
              "09",
              "11",
              "48",
              "49"
            ],
            "hits": [
              "11"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 201,
            "end": 205,
            "basisStart": 116,
            "basisEnd": 200,
            "basisWindowCount": 17,
            "pool": [
              "01",
              "03",
              "09",
              "11",
              "48",
              "49"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 206,
            "end": 210,
            "basisStart": 116,
            "basisEnd": 205,
            "basisWindowCount": 18,
            "pool": [
              "01",
              "03",
              "09",
              "11",
              "28",
              "36",
              "49"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 211,
            "end": 215,
            "basisStart": 116,
            "basisEnd": 210,
            "basisWindowCount": 19,
            "pool": [
              "01",
              "03",
              "04",
              "09",
              "11",
              "33",
              "48"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 216,
            "end": 220,
            "basisStart": 116,
            "basisEnd": 215,
            "basisWindowCount": 20,
            "pool": [
              "01",
              "02",
              "03",
              "07",
              "09",
              "28",
              "36",
              "49"
            ],
            "hits": [
              "49"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 221,
            "end": 225,
            "basisStart": 116,
            "basisEnd": 220,
            "basisWindowCount": 21,
            "pool": [
              "01",
              "02",
              "03",
              "07",
              "09",
              "28",
              "36",
              "49"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 226,
            "end": 230,
            "basisStart": 116,
            "basisEnd": 225,
            "basisWindowCount": 22,
            "pool": [
              "01",
              "03",
              "07",
              "09",
              "28",
              "36",
              "39",
              "49"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 236,
            "end": 240,
            "basisStart": 231,
            "basisEnd": 235,
            "basisWindowCount": 1,
            "pool": [
              "05"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 241,
            "end": 245,
            "basisStart": 231,
            "basisEnd": 240,
            "basisWindowCount": 2,
            "pool": [
              "05",
              "08"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 246,
            "end": 250,
            "basisStart": 231,
            "basisEnd": 245,
            "basisWindowCount": 3,
            "pool": [
              "08",
              "45"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 251,
            "end": 255,
            "basisStart": 231,
            "basisEnd": 250,
            "basisWindowCount": 4,
            "pool": [
              "08",
              "11",
              "15"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 256,
            "end": 260,
            "basisStart": 231,
            "basisEnd": 255,
            "basisWindowCount": 5,
            "pool": [
              "01",
              "08",
              "11",
              "15"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 261,
            "end": 265,
            "basisStart": 231,
            "basisEnd": 260,
            "basisWindowCount": 6,
            "pool": [
              "01",
              "05",
              "08",
              "11",
              "14"
            ],
            "hits": [
              "01",
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 266,
            "end": 270,
            "basisStart": 231,
            "basisEnd": 265,
            "basisWindowCount": 7,
            "pool": [
              "01",
              "05",
              "08",
              "11",
              "14"
            ],
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 271,
            "end": 275,
            "basisStart": 231,
            "basisEnd": 270,
            "basisWindowCount": 8,
            "pool": [
              "01",
              "05",
              "08",
              "11",
              "14"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 276,
            "end": 280,
            "basisStart": 231,
            "basisEnd": 275,
            "basisWindowCount": 9,
            "pool": [
              "01",
              "05",
              "06",
              "08",
              "11",
              "14"
            ],
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 281,
            "end": 285,
            "basisStart": 231,
            "basisEnd": 280,
            "basisWindowCount": 10,
            "pool": [
              "01",
              "05",
              "06",
              "08",
              "11",
              "14"
            ],
            "hits": [
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 286,
            "end": 290,
            "basisStart": 231,
            "basisEnd": 285,
            "basisWindowCount": 11,
            "pool": [
              "01",
              "05",
              "06",
              "08",
              "11",
              "14"
            ],
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 291,
            "end": 295,
            "basisStart": 231,
            "basisEnd": 290,
            "basisWindowCount": 12,
            "pool": [
              "05",
              "08",
              "11",
              "14",
              "44"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 296,
            "end": 300,
            "basisStart": 231,
            "basisEnd": 295,
            "basisWindowCount": 13,
            "pool": [
              "05",
              "08",
              "11",
              "14",
              "24",
              "44"
            ],
            "hits": [
              "44"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 301,
            "end": 305,
            "basisStart": 231,
            "basisEnd": 300,
            "basisWindowCount": 14,
            "pool": [
              "05",
              "08",
              "11",
              "14",
              "24",
              "44"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 306,
            "end": 310,
            "basisStart": 231,
            "basisEnd": 305,
            "basisWindowCount": 15,
            "pool": [
              "03",
              "05",
              "08",
              "11",
              "24",
              "44"
            ],
            "hits": [
              "05",
              "11"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 311,
            "end": 315,
            "basisStart": 231,
            "basisEnd": 310,
            "basisWindowCount": 16,
            "pool": [
              "03",
              "05",
              "08",
              "11",
              "24",
              "44"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 316,
            "end": 320,
            "basisStart": 231,
            "basisEnd": 315,
            "basisWindowCount": 17,
            "pool": [
              "03",
              "05",
              "08",
              "24",
              "44",
              "45"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 321,
            "end": 325,
            "basisStart": 231,
            "basisEnd": 320,
            "basisWindowCount": 18,
            "pool": [
              "01",
              "03",
              "05",
              "06",
              "08",
              "11",
              "14",
              "37"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 326,
            "end": 330,
            "basisStart": 231,
            "basisEnd": 325,
            "basisWindowCount": 19,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "11",
              "14",
              "37",
              "43"
            ],
            "hits": [
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 331,
            "end": 335,
            "basisStart": 231,
            "basisEnd": 330,
            "basisWindowCount": 20,
            "pool": [
              "03",
              "05",
              "08",
              "24",
              "39",
              "44",
              "45"
            ],
            "hits": [
              "03",
              "39"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 336,
            "end": 340,
            "basisStart": 231,
            "basisEnd": 335,
            "basisWindowCount": 21,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "11",
              "14",
              "37",
              "43"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 341,
            "end": 345,
            "basisStart": 231,
            "basisEnd": 340,
            "basisWindowCount": 22,
            "pool": [
              "02",
              "03",
              "05",
              "06",
              "07",
              "08",
              "11",
              "37"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 346,
            "end": 350,
            "basisStart": 231,
            "basisEnd": 345,
            "basisWindowCount": 23,
            "pool": [
              "05",
              "08",
              "11",
              "14",
              "24",
              "25",
              "39",
              "44"
            ],
            "hits": [
              "08",
              "11"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 351,
            "end": 355,
            "basisStart": 231,
            "basisEnd": 350,
            "basisWindowCount": 24,
            "pool": [
              "01",
              "03",
              "05",
              "06",
              "07",
              "08",
              "11",
              "37"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 356,
            "end": 360,
            "basisStart": 231,
            "basisEnd": 355,
            "basisWindowCount": 25,
            "pool": [
              "01",
              "05",
              "06",
              "07",
              "08",
              "14",
              "25",
              "37"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 361,
            "end": 365,
            "basisStart": 231,
            "basisEnd": 360,
            "basisWindowCount": 26,
            "pool": [
              "05",
              "08",
              "11",
              "14",
              "25",
              "37",
              "39",
              "44"
            ],
            "hits": [
              "39"
            ],
            "covered": true
          }
        ]
      },
      "crossYearWalkForwardPlan": {
        "totalWindows": 70,
        "coveredWindows": 39,
        "missCount": 31,
        "hitRate": 55.71,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "pool": [
              "02",
              "09",
              "22",
              "26",
              "41"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 1,
              "currentBasisStart": 1,
              "currentBasisEnd": 5
            },
            "hits": [
              "02"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "pool": [
              "02",
              "08",
              "09",
              "10",
              "22",
              "26",
              "41",
              "43"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 2,
              "currentBasisStart": 1,
              "currentBasisEnd": 10
            },
            "hits": [
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "pool": [
              "01",
              "02",
              "03",
              "08",
              "09",
              "10",
              "17",
              "22"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 3,
              "currentBasisStart": 1,
              "currentBasisEnd": 15
            },
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "pool": [
              "01",
              "02",
              "03",
              "07",
              "08",
              "09",
              "10",
              "17"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 4,
              "currentBasisStart": 1,
              "currentBasisEnd": 20
            },
            "hits": [
              "17"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "pool": [
              "01",
              "02",
              "07",
              "08",
              "09",
              "17",
              "29",
              "33"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 5,
              "currentBasisStart": 1,
              "currentBasisEnd": 25
            },
            "hits": [
              "01",
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 31,
            "end": 35,
            "pool": [
              "01",
              "02",
              "08",
              "09",
              "11",
              "17",
              "29",
              "33"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 6,
              "currentBasisStart": 1,
              "currentBasisEnd": 30
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 36,
            "end": 40,
            "pool": [
              "01",
              "02",
              "03",
              "08",
              "09",
              "11",
              "17",
              "29"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 7,
              "currentBasisStart": 1,
              "currentBasisEnd": 35
            },
            "hits": [
              "11"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 41,
            "end": 45,
            "pool": [
              "01",
              "02",
              "03",
              "08",
              "09",
              "11",
              "17",
              "33"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 8,
              "currentBasisStart": 1,
              "currentBasisEnd": 40
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 46,
            "end": 50,
            "pool": [
              "01",
              "02",
              "03",
              "08",
              "09",
              "11",
              "14",
              "33"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 9,
              "currentBasisStart": 1,
              "currentBasisEnd": 45
            },
            "hits": [
              "11",
              "33"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 51,
            "end": 55,
            "pool": [
              "01",
              "02",
              "03",
              "08",
              "09",
              "11",
              "21",
              "33"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 10,
              "currentBasisStart": 1,
              "currentBasisEnd": 50
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 56,
            "end": 60,
            "pool": [
              "01",
              "02",
              "03",
              "08",
              "11",
              "17",
              "21",
              "33"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 11,
              "currentBasisStart": 1,
              "currentBasisEnd": 55
            },
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 61,
            "end": 65,
            "pool": [
              "02",
              "03",
              "08",
              "11",
              "17",
              "28",
              "31",
              "33"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 12,
              "currentBasisStart": 1,
              "currentBasisEnd": 60
            },
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 66,
            "end": 70,
            "pool": [
              "01",
              "02",
              "03",
              "08",
              "11",
              "17",
              "31",
              "33"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 13,
              "currentBasisStart": 1,
              "currentBasisEnd": 65
            },
            "hits": [
              "31"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 71,
            "end": 75,
            "pool": [
              "01",
              "02",
              "03",
              "08",
              "11",
              "17",
              "31",
              "33"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 14,
              "currentBasisStart": 1,
              "currentBasisEnd": 70
            },
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 76,
            "end": 80,
            "pool": [
              "01",
              "02",
              "03",
              "08",
              "11",
              "17",
              "31",
              "33"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 15,
              "currentBasisStart": 1,
              "currentBasisEnd": 75
            },
            "hits": [
              "02",
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 81,
            "end": 85,
            "pool": [
              "01",
              "02",
              "03",
              "08",
              "11",
              "21",
              "31",
              "33"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 16,
              "currentBasisStart": 1,
              "currentBasisEnd": 80
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 86,
            "end": 90,
            "pool": [
              "01",
              "03",
              "08",
              "11",
              "21",
              "31",
              "33",
              "41"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 17,
              "currentBasisStart": 1,
              "currentBasisEnd": 85
            },
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 91,
            "end": 95,
            "pool": [
              "03",
              "08",
              "10",
              "11",
              "21",
              "31",
              "33",
              "41"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 18,
              "currentBasisStart": 1,
              "currentBasisEnd": 90
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 96,
            "end": 100,
            "pool": [
              "03",
              "08",
              "10",
              "11",
              "12",
              "21",
              "31",
              "41"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 19,
              "currentBasisStart": 1,
              "currentBasisEnd": 95
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 101,
            "end": 105,
            "pool": [
              "02",
              "03",
              "05",
              "08",
              "11",
              "12",
              "31",
              "49"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 20,
              "currentBasisStart": 1,
              "currentBasisEnd": 100
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 106,
            "end": 110,
            "pool": [
              "02",
              "03",
              "08",
              "10",
              "11",
              "12",
              "14",
              "17"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 21,
              "currentBasisStart": 1,
              "currentBasisEnd": 105
            },
            "hits": [
              "08",
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 111,
            "end": 115,
            "pool": [
              "02",
              "03",
              "08",
              "10",
              "11",
              "12",
              "14",
              "17"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 22,
              "currentBasisStart": 1,
              "currentBasisEnd": 110
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 121,
            "end": 125,
            "pool": [
              "04",
              "05",
              "08",
              "14",
              "16",
              "22",
              "35",
              "39"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 1,
              "currentBasisStart": 116,
              "currentBasisEnd": 120
            },
            "hits": [
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 126,
            "end": 130,
            "pool": [
              "01",
              "04",
              "05",
              "08",
              "14",
              "16",
              "22",
              "35"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 2,
              "currentBasisStart": 116,
              "currentBasisEnd": 125
            },
            "hits": [
              "01"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 131,
            "end": 135,
            "pool": [
              "01",
              "04",
              "05",
              "08",
              "14",
              "16",
              "22",
              "35"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 3,
              "currentBasisStart": 116,
              "currentBasisEnd": 130
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 136,
            "end": 140,
            "pool": [
              "01",
              "04",
              "05",
              "08",
              "14",
              "16",
              "35",
              "48"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 4,
              "currentBasisStart": 116,
              "currentBasisEnd": 135
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 141,
            "end": 145,
            "pool": [
              "01",
              "04",
              "05",
              "08",
              "14",
              "32",
              "35",
              "48"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 5,
              "currentBasisStart": 116,
              "currentBasisEnd": 140
            },
            "hits": [
              "48"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 146,
            "end": 150,
            "pool": [
              "04",
              "05",
              "08",
              "14",
              "22",
              "31",
              "35",
              "38"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 6,
              "currentBasisStart": 116,
              "currentBasisEnd": 145
            },
            "hits": [
              "08",
              "35"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 151,
            "end": 155,
            "pool": [
              "04",
              "05",
              "08",
              "14",
              "31",
              "35",
              "38",
              "39"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 7,
              "currentBasisStart": 116,
              "currentBasisEnd": 150
            },
            "hits": [
              "31"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 156,
            "end": 160,
            "pool": [
              "04",
              "05",
              "08",
              "14",
              "31",
              "35",
              "38",
              "39"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 8,
              "currentBasisStart": 116,
              "currentBasisEnd": 155
            },
            "hits": [
              "39"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 161,
            "end": 165,
            "pool": [
              "02",
              "04",
              "08",
              "27",
              "31",
              "35",
              "38",
              "39"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 9,
              "currentBasisStart": 116,
              "currentBasisEnd": 160
            },
            "hits": [
              "02"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 166,
            "end": 170,
            "pool": [
              "02",
              "04",
              "08",
              "27",
              "31",
              "35",
              "38",
              "39"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 10,
              "currentBasisStart": 116,
              "currentBasisEnd": 165
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 171,
            "end": 175,
            "pool": [
              "02",
              "04",
              "11",
              "27",
              "31",
              "35",
              "38",
              "39"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 11,
              "currentBasisStart": 116,
              "currentBasisEnd": 170
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 176,
            "end": 180,
            "pool": [
              "02",
              "09",
              "11",
              "27",
              "31",
              "35",
              "38",
              "39"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 12,
              "currentBasisStart": 116,
              "currentBasisEnd": 175
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 181,
            "end": 185,
            "pool": [
              "02",
              "04",
              "09",
              "11",
              "27",
              "31",
              "35",
              "38"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 13,
              "currentBasisStart": 116,
              "currentBasisEnd": 180
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 186,
            "end": 190,
            "pool": [
              "01",
              "02",
              "09",
              "11",
              "27",
              "31",
              "35",
              "49"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 14,
              "currentBasisStart": 116,
              "currentBasisEnd": 185
            },
            "hits": [
              "01",
              "02"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 191,
            "end": 195,
            "pool": [
              "01",
              "03",
              "04",
              "09",
              "11",
              "35",
              "48",
              "49"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 15,
              "currentBasisStart": 116,
              "currentBasisEnd": 190
            },
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 196,
            "end": 200,
            "pool": [
              "01",
              "03",
              "04",
              "09",
              "11",
              "35",
              "48",
              "49"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 16,
              "currentBasisStart": 116,
              "currentBasisEnd": 195
            },
            "hits": [
              "11"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 201,
            "end": 205,
            "pool": [
              "01",
              "03",
              "09",
              "11",
              "14",
              "35",
              "48",
              "49"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 17,
              "currentBasisStart": 116,
              "currentBasisEnd": 200
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 206,
            "end": 210,
            "pool": [
              "01",
              "03",
              "09",
              "11",
              "14",
              "28",
              "36",
              "49"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 18,
              "currentBasisStart": 116,
              "currentBasisEnd": 205
            },
            "hits": [
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 211,
            "end": 215,
            "pool": [
              "01",
              "03",
              "04",
              "09",
              "11",
              "14",
              "33",
              "48"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 19,
              "currentBasisStart": 116,
              "currentBasisEnd": 210
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 216,
            "end": 220,
            "pool": [
              "01",
              "02",
              "03",
              "07",
              "09",
              "28",
              "36",
              "49"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 20,
              "currentBasisStart": 116,
              "currentBasisEnd": 215
            },
            "hits": [
              "49"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 221,
            "end": 225,
            "pool": [
              "01",
              "02",
              "03",
              "07",
              "09",
              "28",
              "36",
              "49"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 21,
              "currentBasisStart": 116,
              "currentBasisEnd": 220
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 226,
            "end": 230,
            "pool": [
              "01",
              "03",
              "07",
              "09",
              "28",
              "36",
              "39",
              "49"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 22,
              "currentBasisStart": 116,
              "currentBasisEnd": 225
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 236,
            "end": 240,
            "pool": [
              "03",
              "04",
              "05",
              "09",
              "10",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 1,
              "currentBasisStart": 231,
              "currentBasisEnd": 235
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 241,
            "end": 245,
            "pool": [
              "04",
              "05",
              "08",
              "09",
              "10",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 2,
              "currentBasisStart": 231,
              "currentBasisEnd": 240
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 246,
            "end": 250,
            "pool": [
              "04",
              "05",
              "08",
              "09",
              "39",
              "41",
              "45",
              "46"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 3,
              "currentBasisStart": 231,
              "currentBasisEnd": 245
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 251,
            "end": 255,
            "pool": [
              "05",
              "08",
              "09",
              "11",
              "15",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 4,
              "currentBasisStart": 231,
              "currentBasisEnd": 250
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 256,
            "end": 260,
            "pool": [
              "01",
              "05",
              "08",
              "09",
              "11",
              "15",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 5,
              "currentBasisStart": 231,
              "currentBasisEnd": 255
            },
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 261,
            "end": 265,
            "pool": [
              "01",
              "05",
              "08",
              "09",
              "11",
              "14",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 6,
              "currentBasisStart": 231,
              "currentBasisEnd": 260
            },
            "hits": [
              "01",
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 266,
            "end": 270,
            "pool": [
              "01",
              "05",
              "08",
              "09",
              "11",
              "14",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 7,
              "currentBasisStart": 231,
              "currentBasisEnd": 265
            },
            "hits": [
              "05",
              "46"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 271,
            "end": 275,
            "pool": [
              "01",
              "05",
              "08",
              "09",
              "11",
              "14",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 8,
              "currentBasisStart": 231,
              "currentBasisEnd": 270
            },
            "hits": [
              "46"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 276,
            "end": 280,
            "pool": [
              "01",
              "05",
              "06",
              "08",
              "09",
              "11",
              "14",
              "46"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 9,
              "currentBasisStart": 231,
              "currentBasisEnd": 275
            },
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 281,
            "end": 285,
            "pool": [
              "01",
              "05",
              "06",
              "08",
              "09",
              "11",
              "14",
              "46"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 10,
              "currentBasisStart": 231,
              "currentBasisEnd": 280
            },
            "hits": [
              "14",
              "46"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 286,
            "end": 290,
            "pool": [
              "01",
              "05",
              "06",
              "08",
              "09",
              "11",
              "14",
              "46"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 11,
              "currentBasisStart": 231,
              "currentBasisEnd": 285
            },
            "hits": [
              "08",
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 291,
            "end": 295,
            "pool": [
              "05",
              "08",
              "09",
              "11",
              "14",
              "39",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 12,
              "currentBasisStart": 231,
              "currentBasisEnd": 290
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 296,
            "end": 300,
            "pool": [
              "05",
              "08",
              "09",
              "11",
              "14",
              "24",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 13,
              "currentBasisStart": 231,
              "currentBasisEnd": 295
            },
            "hits": [
              "44"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 301,
            "end": 305,
            "pool": [
              "05",
              "08",
              "09",
              "11",
              "14",
              "24",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 14,
              "currentBasisStart": 231,
              "currentBasisEnd": 300
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 306,
            "end": 310,
            "pool": [
              "03",
              "05",
              "08",
              "09",
              "11",
              "24",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 15,
              "currentBasisStart": 231,
              "currentBasisEnd": 305
            },
            "hits": [
              "05",
              "11"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 311,
            "end": 315,
            "pool": [
              "03",
              "05",
              "08",
              "09",
              "11",
              "24",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 16,
              "currentBasisStart": 231,
              "currentBasisEnd": 310
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 316,
            "end": 320,
            "pool": [
              "03",
              "05",
              "08",
              "09",
              "24",
              "44",
              "45",
              "46"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 17,
              "currentBasisStart": 231,
              "currentBasisEnd": 315
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 321,
            "end": 325,
            "pool": [
              "01",
              "03",
              "05",
              "06",
              "08",
              "11",
              "14",
              "37"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 18,
              "currentBasisStart": 231,
              "currentBasisEnd": 320
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 326,
            "end": 330,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "11",
              "14",
              "37",
              "43"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 19,
              "currentBasisStart": 231,
              "currentBasisEnd": 325
            },
            "hits": [
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 331,
            "end": 335,
            "pool": [
              "03",
              "05",
              "08",
              "24",
              "39",
              "44",
              "45",
              "46"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 20,
              "currentBasisStart": 231,
              "currentBasisEnd": 330
            },
            "hits": [
              "03",
              "39"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 336,
            "end": 340,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "11",
              "14",
              "37",
              "43"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 21,
              "currentBasisStart": 231,
              "currentBasisEnd": 335
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 341,
            "end": 345,
            "pool": [
              "02",
              "03",
              "05",
              "06",
              "07",
              "08",
              "11",
              "37"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 22,
              "currentBasisStart": 231,
              "currentBasisEnd": 340
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 346,
            "end": 350,
            "pool": [
              "05",
              "08",
              "11",
              "14",
              "24",
              "25",
              "39",
              "44"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 23,
              "currentBasisStart": 231,
              "currentBasisEnd": 345
            },
            "hits": [
              "08",
              "11"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 351,
            "end": 355,
            "pool": [
              "01",
              "03",
              "05",
              "06",
              "07",
              "08",
              "11",
              "37"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 24,
              "currentBasisStart": 231,
              "currentBasisEnd": 350
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 356,
            "end": 360,
            "pool": [
              "01",
              "05",
              "06",
              "07",
              "08",
              "14",
              "25",
              "37"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 25,
              "currentBasisStart": 231,
              "currentBasisEnd": 355
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 361,
            "end": 365,
            "pool": [
              "05",
              "08",
              "11",
              "14",
              "25",
              "37",
              "39",
              "44"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 26,
              "currentBasisStart": 231,
              "currentBasisEnd": 360
            },
            "hits": [
              "39"
            ],
            "covered": true
          }
        ]
      },
      "currentWindow": {
        "start": 366,
        "end": 370,
        "count": 0,
        "expected": 5,
        "basisStart": null,
        "basisEnd": null,
        "basisWindowCount": 0,
        "pool": [
          "02",
          "14",
          "22",
          "28",
          "30",
          "33",
          "37",
          "39"
        ],
        "crossYearPool": {
          "phase": {
            "start": 1,
            "end": 115
          },
          "pool": [
            "02",
            "14",
            "22",
            "28",
            "30",
            "33",
            "37",
            "39"
          ],
          "basis": {
            "historyYearCount": 0,
            "currentWindowCount": 73,
            "currentBasisStart": 1,
            "currentBasisEnd": 365
          }
        },
        "recommendedPool": [
          "02",
          "14",
          "22",
          "28",
          "30",
          "33",
          "37",
          "39"
        ],
        "recommendationMode": "same-year-stage",
        "comparePools": {
          "sameYearOnly": [],
          "crossYearOnly": [],
          "intersection": [
            "02",
            "14",
            "22",
            "28",
            "30",
            "33",
            "37",
            "39"
          ]
        },
        "tracking": {
          "status": "watch-current-window",
          "rule": "fixed-8-same-year-stage",
          "noChangeBeforeWindowEnd": true,
          "recalcWhen": "completed-window-miss",
          "stageDecayWhen": "two-completed-window-misses",
          "completedMissStreak": 0
        },
        "hits": [],
        "covered": false,
        "remainingDraws": 5,
        "nextAction": "watch-current-window",
        "switchSignal": "no-current-draws"
      }
    },
    {
      "source": "am",
      "year": "2021",
      "mode": "rolling-contiguous",
      "poolSize": 8,
      "pool": [
        "05",
        "08",
        "14",
        "30",
        "33",
        "37",
        "45",
        "48"
      ],
      "totalWindows": 361,
      "coveredWindows": 305,
      "missCount": 56,
      "hitRate": 84.49,
      "fullCovered": false,
      "missWindows": [
        {
          "start": 1,
          "end": 5,
          "nums": [
            "02",
            "09",
            "22",
            "26",
            "41"
          ]
        },
        {
          "start": 13,
          "end": 17,
          "nums": [
            "01",
            "03",
            "17",
            "29",
            "35"
          ]
        },
        {
          "start": 38,
          "end": 42,
          "nums": [
            "06",
            "11",
            "27",
            "31",
            "47"
          ]
        },
        {
          "start": 51,
          "end": 55,
          "nums": [
            "17",
            "31",
            "39",
            "49"
          ]
        },
        {
          "start": 57,
          "end": 61,
          "nums": [
            "01",
            "28",
            "31",
            "32",
            "41"
          ]
        },
        {
          "start": 58,
          "end": 62,
          "nums": [
            "01",
            "28",
            "31",
            "32",
            "40"
          ]
        },
        {
          "start": 59,
          "end": 63,
          "nums": [
            "01",
            "03",
            "28",
            "32",
            "40"
          ]
        },
        {
          "start": 70,
          "end": 74,
          "nums": [
            "03",
            "21",
            "23",
            "27",
            "49"
          ]
        },
        {
          "start": 71,
          "end": 75,
          "nums": [
            "03",
            "21",
            "23",
            "26",
            "49"
          ]
        },
        {
          "start": 72,
          "end": 76,
          "nums": [
            "03",
            "09",
            "23",
            "26",
            "49"
          ]
        },
        {
          "start": 73,
          "end": 77,
          "nums": [
            "09",
            "21",
            "23",
            "26",
            "49"
          ]
        },
        {
          "start": 84,
          "end": 88,
          "nums": [
            "10",
            "15",
            "16",
            "18"
          ]
        },
        {
          "start": 90,
          "end": 94,
          "nums": [
            "12",
            "20",
            "23",
            "49"
          ]
        },
        {
          "start": 91,
          "end": 95,
          "nums": [
            "12",
            "13",
            "20",
            "23"
          ]
        },
        {
          "start": 92,
          "end": 96,
          "nums": [
            "13",
            "20",
            "23",
            "24"
          ]
        },
        {
          "start": 118,
          "end": 122,
          "nums": [
            "01",
            "27",
            "31",
            "35",
            "36"
          ]
        },
        {
          "start": 119,
          "end": 123,
          "nums": [
            "01",
            "04",
            "31",
            "35",
            "36"
          ]
        },
        {
          "start": 138,
          "end": 142,
          "nums": [
            "31",
            "32",
            "42",
            "49"
          ]
        },
        {
          "start": 148,
          "end": 152,
          "nums": [
            "09",
            "11",
            "35",
            "36",
            "39"
          ]
        },
        {
          "start": 171,
          "end": 175,
          "nums": [
            "09",
            "12",
            "34",
            "41"
          ]
        },
        {
          "start": 172,
          "end": 176,
          "nums": [
            "06",
            "09",
            "34",
            "41"
          ]
        },
        {
          "start": 173,
          "end": 177,
          "nums": [
            "04",
            "06",
            "09",
            "34",
            "41"
          ]
        },
        {
          "start": 179,
          "end": 183,
          "nums": [
            "06",
            "10",
            "28",
            "47",
            "49"
          ]
        },
        {
          "start": 180,
          "end": 184,
          "nums": [
            "06",
            "10",
            "26",
            "28",
            "47"
          ]
        },
        {
          "start": 181,
          "end": 185,
          "nums": [
            "01",
            "06",
            "26",
            "28",
            "47"
          ]
        },
        {
          "start": 182,
          "end": 186,
          "nums": [
            "01",
            "20",
            "26",
            "28",
            "47"
          ]
        },
        {
          "start": 183,
          "end": 187,
          "nums": [
            "01",
            "20",
            "26",
            "28"
          ]
        },
        {
          "start": 184,
          "end": 188,
          "nums": [
            "01",
            "18",
            "20",
            "26"
          ]
        },
        {
          "start": 185,
          "end": 189,
          "nums": [
            "01",
            "17",
            "18",
            "20"
          ]
        },
        {
          "start": 186,
          "end": 190,
          "nums": [
            "01",
            "02",
            "17",
            "18",
            "20"
          ]
        },
        {
          "start": 187,
          "end": 191,
          "nums": [
            "01",
            "02",
            "17",
            "18",
            "23"
          ]
        },
        {
          "start": 188,
          "end": 192,
          "nums": [
            "02",
            "03",
            "17",
            "18",
            "23"
          ]
        },
        {
          "start": 189,
          "end": 193,
          "nums": [
            "02",
            "03",
            "17",
            "23",
            "43"
          ]
        },
        {
          "start": 221,
          "end": 225,
          "nums": [
            "04",
            "20",
            "24",
            "39",
            "40"
          ]
        },
        {
          "start": 222,
          "end": 226,
          "nums": [
            "04",
            "17",
            "20",
            "24",
            "40"
          ]
        },
        {
          "start": 244,
          "end": 248,
          "nums": [
            "15",
            "19",
            "21",
            "24",
            "28"
          ]
        },
        {
          "start": 245,
          "end": 249,
          "nums": [
            "15",
            "19",
            "21",
            "24",
            "40"
          ]
        },
        {
          "start": 251,
          "end": 255,
          "nums": [
            "01",
            "02",
            "31",
            "43",
            "44"
          ]
        },
        {
          "start": 252,
          "end": 256,
          "nums": [
            "01",
            "02",
            "19",
            "31",
            "43"
          ]
        },
        {
          "start": 253,
          "end": 257,
          "nums": [
            "01",
            "02",
            "19",
            "43",
            "47"
          ]
        },
        {
          "start": 297,
          "end": 301,
          "nums": [
            "03",
            "36",
            "40",
            "44"
          ]
        },
        {
          "start": 298,
          "end": 302,
          "nums": [
            "03",
            "25",
            "36",
            "40"
          ]
        },
        {
          "start": 299,
          "end": 303,
          "nums": [
            "03",
            "25",
            "36",
            "42"
          ]
        },
        {
          "start": 300,
          "end": 304,
          "nums": [
            "03",
            "25",
            "34",
            "36",
            "42"
          ]
        },
        {
          "start": 319,
          "end": 323,
          "nums": [
            "07",
            "34",
            "39",
            "43"
          ]
        },
        {
          "start": 320,
          "end": 324,
          "nums": [
            "07",
            "22",
            "39",
            "43"
          ]
        },
        {
          "start": 321,
          "end": 325,
          "nums": [
            "07",
            "09",
            "22",
            "39",
            "43"
          ]
        },
        {
          "start": 322,
          "end": 326,
          "nums": [
            "07",
            "09",
            "22",
            "38",
            "39"
          ]
        },
        {
          "start": 323,
          "end": 327,
          "nums": [
            "07",
            "09",
            "22",
            "38",
            "44"
          ]
        },
        {
          "start": 329,
          "end": 333,
          "nums": [
            "03",
            "06",
            "32",
            "35",
            "39"
          ]
        },
        {
          "start": 336,
          "end": 340,
          "nums": [
            "02",
            "07",
            "18",
            "25",
            "49"
          ]
        },
        {
          "start": 337,
          "end": 341,
          "nums": [
            "07",
            "18",
            "25",
            "43",
            "49"
          ]
        },
        {
          "start": 338,
          "end": 342,
          "nums": [
            "18",
            "25",
            "43",
            "46",
            "49"
          ]
        },
        {
          "start": 355,
          "end": 359,
          "nums": [
            "17",
            "22",
            "43",
            "44",
            "46"
          ]
        },
        {
          "start": 356,
          "end": 360,
          "nums": [
            "17",
            "22",
            "32",
            "44",
            "46"
          ]
        },
        {
          "start": 357,
          "end": 361,
          "nums": [
            "17",
            "20",
            "22",
            "32",
            "46"
          ]
        }
      ],
      "phasePlan": null,
      "presetThreePhasePlan": null,
      "walkForwardPlan": null,
      "crossYearWalkForwardPlan": null,
      "currentWindow": null
    },
    {
      "source": "am",
      "year": "2022",
      "mode": "fixed-block",
      "poolSize": 8,
      "pool": [
        "03",
        "08",
        "19",
        "20",
        "26",
        "46",
        "47",
        "49"
      ],
      "totalWindows": 73,
      "coveredWindows": 63,
      "missCount": 10,
      "hitRate": 86.3,
      "fullCovered": false,
      "missWindows": [
        {
          "start": 51,
          "end": 55,
          "nums": [
            "02",
            "10",
            "13",
            "27",
            "40"
          ]
        },
        {
          "start": 106,
          "end": 110,
          "nums": [
            "14",
            "16",
            "34",
            "40",
            "43"
          ]
        },
        {
          "start": 111,
          "end": 115,
          "nums": [
            "09",
            "10",
            "11",
            "21",
            "27"
          ]
        },
        {
          "start": 141,
          "end": 145,
          "nums": [
            "02",
            "06",
            "27",
            "28"
          ]
        },
        {
          "start": 196,
          "end": 200,
          "nums": [
            "13",
            "29",
            "35",
            "39"
          ]
        },
        {
          "start": 231,
          "end": 235,
          "nums": [
            "15",
            "22",
            "31",
            "41"
          ]
        },
        {
          "start": 266,
          "end": 270,
          "nums": [
            "04",
            "09",
            "21",
            "45"
          ]
        },
        {
          "start": 301,
          "end": 305,
          "nums": [
            "02",
            "09",
            "23",
            "44",
            "48"
          ]
        },
        {
          "start": 326,
          "end": 330,
          "nums": [
            "11",
            "30",
            "31",
            "38"
          ]
        },
        {
          "start": 336,
          "end": 340,
          "nums": [
            "01",
            "06",
            "21",
            "29",
            "37"
          ]
        }
      ],
      "phasePlan": {
        "phaseCount": 3,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 140,
            "windowCount": 28,
            "pool": [
              "08",
              "10",
              "16",
              "19",
              "22",
              "32",
              "45",
              "49"
            ],
            "coveredWindows": 28
          },
          {
            "start": 141,
            "end": 300,
            "windowCount": 32,
            "pool": [
              "04",
              "06",
              "15",
              "18",
              "19",
              "20",
              "35",
              "39"
            ],
            "coveredWindows": 32
          },
          {
            "start": 301,
            "end": 365,
            "windowCount": 13,
            "pool": [
              "01",
              "26",
              "30",
              "38",
              "48"
            ],
            "coveredWindows": 13
          }
        ]
      },
      "presetThreePhasePlan": {
        "phaseCount": 3,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 115,
            "windowCount": 23,
            "pool": [
              "06",
              "08",
              "11",
              "19",
              "22",
              "32",
              "40",
              "49"
            ],
            "coveredWindows": 23,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 116,
            "end": 230,
            "windowCount": 23,
            "pool": [
              "02",
              "04",
              "16",
              "19",
              "39",
              "41",
              "47",
              "49"
            ],
            "coveredWindows": 23,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 231,
            "end": 365,
            "windowCount": 27,
            "pool": [
              "06",
              "15",
              "17",
              "18",
              "38",
              "45",
              "46",
              "48"
            ],
            "coveredWindows": 27,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          }
        ]
      },
      "walkForwardPlan": {
        "totalWindows": 70,
        "coveredWindows": 32,
        "missCount": 38,
        "hitRate": 45.71,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "basisStart": 1,
            "basisEnd": 5,
            "basisWindowCount": 1,
            "pool": [
              "10"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "basisStart": 1,
            "basisEnd": 10,
            "basisWindowCount": 2,
            "pool": [
              "10",
              "17"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "basisStart": 1,
            "basisEnd": 15,
            "basisWindowCount": 3,
            "pool": [
              "10",
              "17",
              "20"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "basisStart": 1,
            "basisEnd": 20,
            "basisWindowCount": 4,
            "pool": [
              "10",
              "20",
              "39"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "basisStart": 1,
            "basisEnd": 25,
            "basisWindowCount": 5,
            "pool": [
              "10",
              "17",
              "19",
              "20"
            ],
            "hits": [
              "19"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 31,
            "end": 35,
            "basisStart": 1,
            "basisEnd": 30,
            "basisWindowCount": 6,
            "pool": [
              "10",
              "17",
              "19",
              "20"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 36,
            "end": 40,
            "basisStart": 1,
            "basisEnd": 35,
            "basisWindowCount": 7,
            "pool": [
              "10",
              "19",
              "20",
              "49"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 41,
            "end": 45,
            "basisStart": 1,
            "basisEnd": 40,
            "basisWindowCount": 8,
            "pool": [
              "19",
              "20",
              "21",
              "49"
            ],
            "hits": [
              "21"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 46,
            "end": 50,
            "basisStart": 1,
            "basisEnd": 45,
            "basisWindowCount": 9,
            "pool": [
              "19",
              "20",
              "21",
              "49"
            ],
            "hits": [
              "19"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 51,
            "end": 55,
            "basisStart": 1,
            "basisEnd": 50,
            "basisWindowCount": 10,
            "pool": [
              "19",
              "20",
              "21",
              "49"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 56,
            "end": 60,
            "basisStart": 1,
            "basisEnd": 55,
            "basisWindowCount": 11,
            "pool": [
              "02",
              "19",
              "20",
              "21",
              "49"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 61,
            "end": 65,
            "basisStart": 1,
            "basisEnd": 60,
            "basisWindowCount": 12,
            "pool": [
              "02",
              "16",
              "17",
              "19",
              "20",
              "21"
            ],
            "hits": [
              "02"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 66,
            "end": 70,
            "basisStart": 1,
            "basisEnd": 65,
            "basisWindowCount": 13,
            "pool": [
              "08",
              "10",
              "19",
              "32",
              "49"
            ],
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 71,
            "end": 75,
            "basisStart": 1,
            "basisEnd": 70,
            "basisWindowCount": 14,
            "pool": [
              "08",
              "10",
              "19",
              "32",
              "49"
            ],
            "hits": [
              "19",
              "32"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 76,
            "end": 80,
            "basisStart": 1,
            "basisEnd": 75,
            "basisWindowCount": 15,
            "pool": [
              "08",
              "10",
              "19",
              "32",
              "49"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 81,
            "end": 85,
            "basisStart": 1,
            "basisEnd": 80,
            "basisWindowCount": 16,
            "pool": [
              "08",
              "10",
              "19",
              "22",
              "32",
              "49"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 86,
            "end": 90,
            "basisStart": 1,
            "basisEnd": 85,
            "basisWindowCount": 17,
            "pool": [
              "08",
              "10",
              "17",
              "19",
              "22",
              "26",
              "32"
            ],
            "hits": [
              "19"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 91,
            "end": 95,
            "basisStart": 1,
            "basisEnd": 90,
            "basisWindowCount": 18,
            "pool": [
              "08",
              "10",
              "17",
              "19",
              "22",
              "26",
              "32"
            ],
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 96,
            "end": 100,
            "basisStart": 1,
            "basisEnd": 95,
            "basisWindowCount": 19,
            "pool": [
              "08",
              "10",
              "17",
              "19",
              "22",
              "26",
              "32"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 101,
            "end": 105,
            "basisStart": 1,
            "basisEnd": 100,
            "basisWindowCount": 20,
            "pool": [
              "04",
              "08",
              "10",
              "19",
              "22",
              "32",
              "49"
            ],
            "hits": [
              "08",
              "22"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 106,
            "end": 110,
            "basisStart": 1,
            "basisEnd": 105,
            "basisWindowCount": 21,
            "pool": [
              "04",
              "08",
              "10",
              "19",
              "22",
              "32",
              "49"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 111,
            "end": 115,
            "basisStart": 1,
            "basisEnd": 110,
            "basisWindowCount": 22,
            "pool": [
              "08",
              "17",
              "19",
              "20",
              "21",
              "22",
              "26",
              "40"
            ],
            "hits": [
              "21"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 121,
            "end": 125,
            "basisStart": 116,
            "basisEnd": 120,
            "basisWindowCount": 1,
            "pool": [
              "16"
            ],
            "hits": [
              "16"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 126,
            "end": 130,
            "basisStart": 116,
            "basisEnd": 125,
            "basisWindowCount": 2,
            "pool": [
              "16"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 131,
            "end": 135,
            "basisStart": 116,
            "basisEnd": 130,
            "basisWindowCount": 3,
            "pool": [
              "12",
              "16"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 136,
            "end": 140,
            "basisStart": 116,
            "basisEnd": 135,
            "basisWindowCount": 4,
            "pool": [
              "16",
              "45"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 141,
            "end": 145,
            "basisStart": 116,
            "basisEnd": 140,
            "basisWindowCount": 5,
            "pool": [
              "03",
              "16",
              "48"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 146,
            "end": 150,
            "basisStart": 116,
            "basisEnd": 145,
            "basisWindowCount": 6,
            "pool": [
              "16",
              "27",
              "48"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 151,
            "end": 155,
            "basisStart": 116,
            "basisEnd": 150,
            "basisWindowCount": 7,
            "pool": [
              "12",
              "16",
              "17",
              "27"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 156,
            "end": 160,
            "basisStart": 116,
            "basisEnd": 155,
            "basisWindowCount": 8,
            "pool": [
              "05",
              "12",
              "16",
              "17",
              "27"
            ],
            "hits": [
              "12",
              "16"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 161,
            "end": 165,
            "basisStart": 116,
            "basisEnd": 160,
            "basisWindowCount": 9,
            "pool": [
              "05",
              "12",
              "16",
              "17",
              "27"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 166,
            "end": 170,
            "basisStart": 116,
            "basisEnd": 165,
            "basisWindowCount": 10,
            "pool": [
              "02",
              "05",
              "16",
              "17",
              "45"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 171,
            "end": 175,
            "basisStart": 116,
            "basisEnd": 170,
            "basisWindowCount": 11,
            "pool": [
              "02",
              "05",
              "16",
              "19",
              "42"
            ],
            "hits": [
              "42"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 176,
            "end": 180,
            "basisStart": 116,
            "basisEnd": 175,
            "basisWindowCount": 12,
            "pool": [
              "12",
              "16",
              "17",
              "27",
              "49"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 181,
            "end": 185,
            "basisStart": 116,
            "basisEnd": 180,
            "basisWindowCount": 13,
            "pool": [
              "12",
              "16",
              "17",
              "20",
              "27",
              "49"
            ],
            "hits": [
              "16"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 186,
            "end": 190,
            "basisStart": 116,
            "basisEnd": 185,
            "basisWindowCount": 14,
            "pool": [
              "12",
              "16",
              "17",
              "20",
              "27",
              "49"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 191,
            "end": 195,
            "basisStart": 116,
            "basisEnd": 190,
            "basisWindowCount": 15,
            "pool": [
              "02",
              "05",
              "16",
              "19",
              "20",
              "42"
            ],
            "hits": [
              "02"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 196,
            "end": 200,
            "basisStart": 116,
            "basisEnd": 195,
            "basisWindowCount": 16,
            "pool": [
              "02",
              "04",
              "12",
              "16",
              "19",
              "20",
              "49"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 201,
            "end": 205,
            "basisStart": 116,
            "basisEnd": 200,
            "basisWindowCount": 17,
            "pool": [
              "02",
              "04",
              "12",
              "13",
              "16",
              "19",
              "20",
              "49"
            ],
            "hits": [
              "19"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 206,
            "end": 210,
            "basisStart": 116,
            "basisEnd": 205,
            "basisWindowCount": 18,
            "pool": [
              "02",
              "05",
              "13",
              "16",
              "19",
              "20",
              "42"
            ],
            "hits": [
              "19"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 211,
            "end": 215,
            "basisStart": 116,
            "basisEnd": 210,
            "basisWindowCount": 19,
            "pool": [
              "02",
              "05",
              "13",
              "16",
              "19",
              "20",
              "42"
            ],
            "hits": [
              "42"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 216,
            "end": 220,
            "basisStart": 116,
            "basisEnd": 215,
            "basisWindowCount": 20,
            "pool": [
              "02",
              "05",
              "13",
              "16",
              "19",
              "20",
              "42"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 221,
            "end": 225,
            "basisStart": 116,
            "basisEnd": 220,
            "basisWindowCount": 21,
            "pool": [
              "02",
              "05",
              "13",
              "16",
              "19",
              "41",
              "42"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 226,
            "end": 230,
            "basisStart": 116,
            "basisEnd": 225,
            "basisWindowCount": 22,
            "pool": [
              "02",
              "04",
              "12",
              "16",
              "18",
              "19",
              "20",
              "39"
            ],
            "hits": [
              "39"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 236,
            "end": 240,
            "basisStart": 231,
            "basisEnd": 235,
            "basisWindowCount": 1,
            "pool": [
              "15"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 241,
            "end": 245,
            "basisStart": 231,
            "basisEnd": 240,
            "basisWindowCount": 2,
            "pool": [
              "05",
              "15"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 246,
            "end": 250,
            "basisStart": 231,
            "basisEnd": 245,
            "basisWindowCount": 3,
            "pool": [
              "05",
              "06",
              "15"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 251,
            "end": 255,
            "basisStart": 231,
            "basisEnd": 250,
            "basisWindowCount": 4,
            "pool": [
              "04",
              "05",
              "06",
              "15"
            ],
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 256,
            "end": 260,
            "basisStart": 231,
            "basisEnd": 255,
            "basisWindowCount": 5,
            "pool": [
              "04",
              "05",
              "06",
              "15"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 261,
            "end": 265,
            "basisStart": 231,
            "basisEnd": 260,
            "basisWindowCount": 6,
            "pool": [
              "04",
              "05",
              "06",
              "07",
              "15"
            ],
            "hits": [
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 266,
            "end": 270,
            "basisStart": 231,
            "basisEnd": 265,
            "basisWindowCount": 7,
            "pool": [
              "04",
              "05",
              "06",
              "07",
              "15"
            ],
            "hits": [
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 271,
            "end": 275,
            "basisStart": 231,
            "basisEnd": 270,
            "basisWindowCount": 8,
            "pool": [
              "04",
              "05",
              "06",
              "07",
              "15"
            ],
            "hits": [
              "07"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 276,
            "end": 280,
            "basisStart": 231,
            "basisEnd": 275,
            "basisWindowCount": 9,
            "pool": [
              "04",
              "05",
              "06",
              "07",
              "15"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 281,
            "end": 285,
            "basisStart": 231,
            "basisEnd": 280,
            "basisWindowCount": 10,
            "pool": [
              "04",
              "05",
              "06",
              "07",
              "15",
              "18"
            ],
            "hits": [
              "18"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 286,
            "end": 290,
            "basisStart": 231,
            "basisEnd": 285,
            "basisWindowCount": 11,
            "pool": [
              "04",
              "05",
              "06",
              "07",
              "15",
              "18"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 291,
            "end": 295,
            "basisStart": 231,
            "basisEnd": 290,
            "basisWindowCount": 12,
            "pool": [
              "04",
              "05",
              "06",
              "07",
              "09",
              "15",
              "18"
            ],
            "hits": [
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 296,
            "end": 300,
            "basisStart": 231,
            "basisEnd": 295,
            "basisWindowCount": 13,
            "pool": [
              "04",
              "05",
              "06",
              "07",
              "09",
              "15",
              "18"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 301,
            "end": 305,
            "basisStart": 231,
            "basisEnd": 300,
            "basisWindowCount": 14,
            "pool": [
              "04",
              "05",
              "06",
              "09",
              "15",
              "17",
              "18"
            ],
            "hits": [
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 306,
            "end": 310,
            "basisStart": 231,
            "basisEnd": 305,
            "basisWindowCount": 15,
            "pool": [
              "04",
              "05",
              "06",
              "09",
              "15",
              "17",
              "18"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 311,
            "end": 315,
            "basisStart": 231,
            "basisEnd": 310,
            "basisWindowCount": 16,
            "pool": [
              "05",
              "06",
              "09",
              "15",
              "17",
              "18",
              "46"
            ],
            "hits": [
              "15"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 316,
            "end": 320,
            "basisStart": 231,
            "basisEnd": 315,
            "basisWindowCount": 17,
            "pool": [
              "05",
              "09",
              "10",
              "15",
              "17",
              "18",
              "33"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 321,
            "end": 325,
            "basisStart": 231,
            "basisEnd": 320,
            "basisWindowCount": 18,
            "pool": [
              "03",
              "05",
              "07",
              "09",
              "10",
              "15",
              "18",
              "33"
            ],
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 326,
            "end": 330,
            "basisStart": 231,
            "basisEnd": 325,
            "basisWindowCount": 19,
            "pool": [
              "01",
              "03",
              "05",
              "06",
              "07",
              "09",
              "15",
              "46"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 331,
            "end": 335,
            "basisStart": 231,
            "basisEnd": 330,
            "basisWindowCount": 20,
            "pool": [
              "01",
              "03",
              "04",
              "05",
              "06",
              "07",
              "09",
              "30"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 336,
            "end": 340,
            "basisStart": 231,
            "basisEnd": 335,
            "basisWindowCount": 21,
            "pool": [
              "01",
              "03",
              "04",
              "06",
              "07",
              "09",
              "20",
              "30"
            ],
            "hits": [
              "01",
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 341,
            "end": 345,
            "basisStart": 231,
            "basisEnd": 340,
            "basisWindowCount": 22,
            "pool": [
              "06",
              "09",
              "11",
              "15",
              "17",
              "18",
              "20",
              "46"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 346,
            "end": 350,
            "basisStart": 231,
            "basisEnd": 345,
            "basisWindowCount": 23,
            "pool": [
              "01",
              "03",
              "04",
              "06",
              "07",
              "09",
              "20",
              "30"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 351,
            "end": 355,
            "basisStart": 231,
            "basisEnd": 350,
            "basisWindowCount": 24,
            "pool": [
              "01",
              "03",
              "05",
              "07",
              "09",
              "10",
              "26",
              "30"
            ],
            "hits": [
              "10",
              "26"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 356,
            "end": 360,
            "basisStart": 231,
            "basisEnd": 355,
            "basisWindowCount": 25,
            "pool": [
              "01",
              "03",
              "05",
              "07",
              "09",
              "10",
              "26",
              "30"
            ],
            "hits": [
              "30"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 361,
            "end": 365,
            "basisStart": 231,
            "basisEnd": 360,
            "basisWindowCount": 26,
            "pool": [
              "01",
              "03",
              "05",
              "07",
              "09",
              "10",
              "26",
              "30"
            ],
            "hits": [
              "07"
            ],
            "covered": true
          }
        ]
      },
      "crossYearWalkForwardPlan": {
        "totalWindows": 70,
        "coveredWindows": 44,
        "missCount": 26,
        "hitRate": 62.86,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "pool": [
              "03",
              "08",
              "09",
              "10",
              "11",
              "12",
              "14",
              "17"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 1,
              "currentBasisStart": 1,
              "currentBasisEnd": 5
            },
            "hits": [
              "17"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "pool": [
              "03",
              "08",
              "09",
              "10",
              "11",
              "12",
              "14",
              "17"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 2,
              "currentBasisStart": 1,
              "currentBasisEnd": 10
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "pool": [
              "03",
              "08",
              "09",
              "10",
              "11",
              "14",
              "17",
              "20"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 3,
              "currentBasisStart": 1,
              "currentBasisEnd": 15
            },
            "hits": [
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "pool": [
              "03",
              "08",
              "09",
              "10",
              "14",
              "17",
              "20",
              "39"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 4,
              "currentBasisStart": 1,
              "currentBasisEnd": 20
            },
            "hits": [
              "03",
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "pool": [
              "03",
              "08",
              "09",
              "10",
              "14",
              "17",
              "19",
              "20"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 5,
              "currentBasisStart": 1,
              "currentBasisEnd": 25
            },
            "hits": [
              "19"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 31,
            "end": 35,
            "pool": [
              "03",
              "08",
              "09",
              "10",
              "14",
              "17",
              "19",
              "20"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 6,
              "currentBasisStart": 1,
              "currentBasisEnd": 30
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 36,
            "end": 40,
            "pool": [
              "03",
              "08",
              "09",
              "10",
              "14",
              "19",
              "20",
              "49"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 7,
              "currentBasisStart": 1,
              "currentBasisEnd": 35
            },
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 41,
            "end": 45,
            "pool": [
              "03",
              "08",
              "09",
              "14",
              "19",
              "20",
              "21",
              "49"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 8,
              "currentBasisStart": 1,
              "currentBasisEnd": 40
            },
            "hits": [
              "08",
              "21"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 46,
            "end": 50,
            "pool": [
              "03",
              "08",
              "09",
              "14",
              "19",
              "20",
              "21",
              "49"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 9,
              "currentBasisStart": 1,
              "currentBasisEnd": 45
            },
            "hits": [
              "19"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 51,
            "end": 55,
            "pool": [
              "03",
              "08",
              "09",
              "14",
              "19",
              "20",
              "21",
              "49"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 10,
              "currentBasisStart": 1,
              "currentBasisEnd": 50
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 56,
            "end": 60,
            "pool": [
              "02",
              "03",
              "08",
              "10",
              "19",
              "20",
              "21",
              "49"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 11,
              "currentBasisStart": 1,
              "currentBasisEnd": 55
            },
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 61,
            "end": 65,
            "pool": [
              "02",
              "03",
              "08",
              "16",
              "17",
              "19",
              "20",
              "21"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 12,
              "currentBasisStart": 1,
              "currentBasisEnd": 60
            },
            "hits": [
              "02",
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 66,
            "end": 70,
            "pool": [
              "03",
              "08",
              "09",
              "10",
              "14",
              "19",
              "32",
              "49"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 13,
              "currentBasisStart": 1,
              "currentBasisEnd": 65
            },
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 71,
            "end": 75,
            "pool": [
              "03",
              "08",
              "10",
              "11",
              "12",
              "19",
              "32",
              "49"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 14,
              "currentBasisStart": 1,
              "currentBasisEnd": 70
            },
            "hits": [
              "19",
              "32"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 76,
            "end": 80,
            "pool": [
              "03",
              "08",
              "10",
              "11",
              "12",
              "19",
              "32",
              "49"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 15,
              "currentBasisStart": 1,
              "currentBasisEnd": 75
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 81,
            "end": 85,
            "pool": [
              "03",
              "08",
              "10",
              "11",
              "19",
              "22",
              "32",
              "49"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 16,
              "currentBasisStart": 1,
              "currentBasisEnd": 80
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 86,
            "end": 90,
            "pool": [
              "03",
              "08",
              "10",
              "17",
              "19",
              "22",
              "26",
              "32"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 17,
              "currentBasisStart": 1,
              "currentBasisEnd": 85
            },
            "hits": [
              "19"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 91,
            "end": 95,
            "pool": [
              "08",
              "10",
              "11",
              "17",
              "19",
              "22",
              "26",
              "32"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 18,
              "currentBasisStart": 1,
              "currentBasisEnd": 90
            },
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 96,
            "end": 100,
            "pool": [
              "08",
              "10",
              "11",
              "17",
              "19",
              "22",
              "26",
              "32"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 19,
              "currentBasisStart": 1,
              "currentBasisEnd": 95
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 101,
            "end": 105,
            "pool": [
              "04",
              "08",
              "10",
              "11",
              "19",
              "22",
              "32",
              "49"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 20,
              "currentBasisStart": 1,
              "currentBasisEnd": 100
            },
            "hits": [
              "08",
              "22"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 106,
            "end": 110,
            "pool": [
              "04",
              "08",
              "10",
              "11",
              "19",
              "22",
              "32",
              "49"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 21,
              "currentBasisStart": 1,
              "currentBasisEnd": 105
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 111,
            "end": 115,
            "pool": [
              "08",
              "17",
              "19",
              "20",
              "21",
              "22",
              "26",
              "40"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 22,
              "currentBasisStart": 1,
              "currentBasisEnd": 110
            },
            "hits": [
              "21"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 121,
            "end": 125,
            "pool": [
              "04",
              "07",
              "14",
              "16",
              "28",
              "35",
              "36",
              "39"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 1,
              "currentBasisStart": 116,
              "currentBasisEnd": 120
            },
            "hits": [
              "16",
              "36"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 126,
            "end": 130,
            "pool": [
              "04",
              "07",
              "14",
              "16",
              "28",
              "35",
              "36",
              "39"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 2,
              "currentBasisStart": 116,
              "currentBasisEnd": 125
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 131,
            "end": 135,
            "pool": [
              "04",
              "12",
              "14",
              "16",
              "28",
              "35",
              "36",
              "39"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 3,
              "currentBasisStart": 116,
              "currentBasisEnd": 130
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 136,
            "end": 140,
            "pool": [
              "04",
              "14",
              "16",
              "28",
              "35",
              "36",
              "39",
              "45"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 4,
              "currentBasisStart": 116,
              "currentBasisEnd": 135
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 141,
            "end": 145,
            "pool": [
              "03",
              "04",
              "14",
              "16",
              "28",
              "36",
              "39",
              "48"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 5,
              "currentBasisStart": 116,
              "currentBasisEnd": 140
            },
            "hits": [
              "28"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 146,
            "end": 150,
            "pool": [
              "04",
              "14",
              "16",
              "27",
              "28",
              "36",
              "39",
              "48"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 6,
              "currentBasisStart": 116,
              "currentBasisEnd": 145
            },
            "hits": [
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 151,
            "end": 155,
            "pool": [
              "04",
              "12",
              "16",
              "17",
              "27",
              "28",
              "36",
              "39"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 7,
              "currentBasisStart": 116,
              "currentBasisEnd": 150
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 156,
            "end": 160,
            "pool": [
              "04",
              "05",
              "12",
              "14",
              "16",
              "17",
              "27",
              "39"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 8,
              "currentBasisStart": 116,
              "currentBasisEnd": 155
            },
            "hits": [
              "12",
              "14",
              "16"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 161,
            "end": 165,
            "pool": [
              "04",
              "05",
              "12",
              "14",
              "16",
              "17",
              "27",
              "39"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 9,
              "currentBasisStart": 116,
              "currentBasisEnd": 160
            },
            "hits": [
              "39"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 166,
            "end": 170,
            "pool": [
              "02",
              "04",
              "05",
              "14",
              "16",
              "17",
              "39",
              "45"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 10,
              "currentBasisStart": 116,
              "currentBasisEnd": 165
            },
            "hits": [
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 171,
            "end": 175,
            "pool": [
              "02",
              "04",
              "05",
              "14",
              "16",
              "19",
              "39",
              "42"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 11,
              "currentBasisStart": 116,
              "currentBasisEnd": 170
            },
            "hits": [
              "42"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 176,
            "end": 180,
            "pool": [
              "04",
              "12",
              "14",
              "16",
              "17",
              "27",
              "39",
              "49"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 12,
              "currentBasisStart": 116,
              "currentBasisEnd": 175
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 181,
            "end": 185,
            "pool": [
              "04",
              "12",
              "16",
              "17",
              "20",
              "27",
              "39",
              "49"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 13,
              "currentBasisStart": 116,
              "currentBasisEnd": 180
            },
            "hits": [
              "04",
              "16"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 186,
            "end": 190,
            "pool": [
              "04",
              "12",
              "16",
              "17",
              "20",
              "27",
              "39",
              "49"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 14,
              "currentBasisStart": 116,
              "currentBasisEnd": 185
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 191,
            "end": 195,
            "pool": [
              "02",
              "04",
              "05",
              "16",
              "19",
              "20",
              "39",
              "42"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 15,
              "currentBasisStart": 116,
              "currentBasisEnd": 190
            },
            "hits": [
              "02",
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 196,
            "end": 200,
            "pool": [
              "02",
              "04",
              "12",
              "16",
              "19",
              "20",
              "39",
              "49"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 16,
              "currentBasisStart": 116,
              "currentBasisEnd": 195
            },
            "hits": [
              "39"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 201,
            "end": 205,
            "pool": [
              "02",
              "04",
              "12",
              "16",
              "19",
              "20",
              "39",
              "49"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 17,
              "currentBasisStart": 116,
              "currentBasisEnd": 200
            },
            "hits": [
              "19"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 206,
            "end": 210,
            "pool": [
              "02",
              "04",
              "05",
              "16",
              "19",
              "20",
              "39",
              "42"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 18,
              "currentBasisStart": 116,
              "currentBasisEnd": 205
            },
            "hits": [
              "19"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 211,
            "end": 215,
            "pool": [
              "02",
              "04",
              "05",
              "16",
              "19",
              "20",
              "39",
              "42"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 19,
              "currentBasisStart": 116,
              "currentBasisEnd": 210
            },
            "hits": [
              "39",
              "42"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 216,
            "end": 220,
            "pool": [
              "02",
              "04",
              "05",
              "16",
              "19",
              "20",
              "39",
              "42"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 20,
              "currentBasisStart": 116,
              "currentBasisEnd": 215
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 221,
            "end": 225,
            "pool": [
              "02",
              "04",
              "05",
              "16",
              "19",
              "39",
              "41",
              "42"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 21,
              "currentBasisStart": 116,
              "currentBasisEnd": 220
            },
            "hits": [
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 226,
            "end": 230,
            "pool": [
              "02",
              "04",
              "12",
              "16",
              "18",
              "19",
              "20",
              "39"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 22,
              "currentBasisStart": 116,
              "currentBasisEnd": 225
            },
            "hits": [
              "39"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 236,
            "end": 240,
            "pool": [
              "05",
              "09",
              "15",
              "24",
              "39",
              "41",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 1,
              "currentBasisStart": 231,
              "currentBasisEnd": 235
            },
            "hits": [
              "05",
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 241,
            "end": 245,
            "pool": [
              "05",
              "09",
              "15",
              "24",
              "39",
              "41",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 2,
              "currentBasisStart": 231,
              "currentBasisEnd": 240
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 246,
            "end": 250,
            "pool": [
              "05",
              "06",
              "09",
              "15",
              "39",
              "41",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 3,
              "currentBasisStart": 231,
              "currentBasisEnd": 245
            },
            "hits": [
              "46"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 251,
            "end": 255,
            "pool": [
              "04",
              "05",
              "06",
              "09",
              "15",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 4,
              "currentBasisStart": 231,
              "currentBasisEnd": 250
            },
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 256,
            "end": 260,
            "pool": [
              "04",
              "05",
              "06",
              "09",
              "15",
              "25",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 5,
              "currentBasisStart": 231,
              "currentBasisEnd": 255
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 261,
            "end": 265,
            "pool": [
              "04",
              "05",
              "06",
              "07",
              "09",
              "15",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 6,
              "currentBasisStart": 231,
              "currentBasisEnd": 260
            },
            "hits": [
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 266,
            "end": 270,
            "pool": [
              "04",
              "05",
              "06",
              "07",
              "09",
              "15",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 7,
              "currentBasisStart": 231,
              "currentBasisEnd": 265
            },
            "hits": [
              "04",
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 271,
            "end": 275,
            "pool": [
              "04",
              "05",
              "06",
              "07",
              "09",
              "15",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 8,
              "currentBasisStart": 231,
              "currentBasisEnd": 270
            },
            "hits": [
              "07"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 276,
            "end": 280,
            "pool": [
              "04",
              "05",
              "06",
              "07",
              "09",
              "15",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 9,
              "currentBasisStart": 231,
              "currentBasisEnd": 275
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 281,
            "end": 285,
            "pool": [
              "04",
              "05",
              "06",
              "07",
              "15",
              "18",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 10,
              "currentBasisStart": 231,
              "currentBasisEnd": 280
            },
            "hits": [
              "18"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 286,
            "end": 290,
            "pool": [
              "04",
              "05",
              "06",
              "07",
              "15",
              "18",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 11,
              "currentBasisStart": 231,
              "currentBasisEnd": 285
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 291,
            "end": 295,
            "pool": [
              "04",
              "05",
              "06",
              "07",
              "09",
              "15",
              "18",
              "39"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 12,
              "currentBasisStart": 231,
              "currentBasisEnd": 290
            },
            "hits": [
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 296,
            "end": 300,
            "pool": [
              "04",
              "05",
              "06",
              "07",
              "09",
              "15",
              "18",
              "39"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 13,
              "currentBasisStart": 231,
              "currentBasisEnd": 295
            },
            "hits": [
              "39"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 301,
            "end": 305,
            "pool": [
              "04",
              "05",
              "06",
              "09",
              "15",
              "17",
              "18",
              "39"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 14,
              "currentBasisStart": 231,
              "currentBasisEnd": 300
            },
            "hits": [
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 306,
            "end": 310,
            "pool": [
              "04",
              "05",
              "06",
              "09",
              "15",
              "17",
              "18",
              "39"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 15,
              "currentBasisStart": 231,
              "currentBasisEnd": 305
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 311,
            "end": 315,
            "pool": [
              "05",
              "06",
              "09",
              "15",
              "17",
              "18",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 16,
              "currentBasisStart": 231,
              "currentBasisEnd": 310
            },
            "hits": [
              "15"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 316,
            "end": 320,
            "pool": [
              "05",
              "09",
              "10",
              "15",
              "17",
              "18",
              "33",
              "39"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 17,
              "currentBasisStart": 231,
              "currentBasisEnd": 315
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 321,
            "end": 325,
            "pool": [
              "03",
              "05",
              "09",
              "10",
              "15",
              "18",
              "33",
              "39"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 18,
              "currentBasisStart": 231,
              "currentBasisEnd": 320
            },
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 326,
            "end": 330,
            "pool": [
              "01",
              "03",
              "05",
              "06",
              "09",
              "15",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 19,
              "currentBasisStart": 231,
              "currentBasisEnd": 325
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 331,
            "end": 335,
            "pool": [
              "01",
              "03",
              "04",
              "05",
              "06",
              "09",
              "30",
              "39"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 20,
              "currentBasisStart": 231,
              "currentBasisEnd": 330
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 336,
            "end": 340,
            "pool": [
              "01",
              "03",
              "04",
              "05",
              "06",
              "09",
              "20",
              "39"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 21,
              "currentBasisStart": 231,
              "currentBasisEnd": 335
            },
            "hits": [
              "01",
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 341,
            "end": 345,
            "pool": [
              "05",
              "06",
              "09",
              "11",
              "18",
              "20",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 22,
              "currentBasisStart": 231,
              "currentBasisEnd": 340
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 346,
            "end": 350,
            "pool": [
              "01",
              "03",
              "04",
              "05",
              "06",
              "09",
              "20",
              "39"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 23,
              "currentBasisStart": 231,
              "currentBasisEnd": 345
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 351,
            "end": 355,
            "pool": [
              "01",
              "03",
              "05",
              "07",
              "09",
              "10",
              "26",
              "39"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 24,
              "currentBasisStart": 231,
              "currentBasisEnd": 350
            },
            "hits": [
              "10",
              "26"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 356,
            "end": 360,
            "pool": [
              "01",
              "03",
              "05",
              "07",
              "09",
              "10",
              "26",
              "39"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 25,
              "currentBasisStart": 231,
              "currentBasisEnd": 355
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 361,
            "end": 365,
            "pool": [
              "01",
              "03",
              "05",
              "09",
              "10",
              "26",
              "30",
              "39"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 26,
              "currentBasisStart": 231,
              "currentBasisEnd": 360
            },
            "hits": [],
            "covered": false
          }
        ]
      },
      "currentWindow": {
        "start": 366,
        "end": 370,
        "count": 0,
        "expected": 5,
        "basisStart": null,
        "basisEnd": null,
        "basisWindowCount": 0,
        "pool": [
          "03",
          "08",
          "19",
          "20",
          "26",
          "46",
          "47",
          "49"
        ],
        "crossYearPool": {
          "phase": {
            "start": 1,
            "end": 115
          },
          "pool": [
            "03",
            "08",
            "19",
            "20",
            "26",
            "46",
            "47",
            "49"
          ],
          "basis": {
            "historyYearCount": 1,
            "currentWindowCount": 73,
            "currentBasisStart": 1,
            "currentBasisEnd": 365
          }
        },
        "recommendedPool": [
          "03",
          "08",
          "19",
          "20",
          "26",
          "46",
          "47",
          "49"
        ],
        "recommendationMode": "same-year-stage",
        "comparePools": {
          "sameYearOnly": [],
          "crossYearOnly": [],
          "intersection": [
            "03",
            "08",
            "19",
            "20",
            "26",
            "46",
            "47",
            "49"
          ]
        },
        "tracking": {
          "status": "watch-current-window",
          "rule": "fixed-8-same-year-stage",
          "noChangeBeforeWindowEnd": true,
          "recalcWhen": "completed-window-miss",
          "stageDecayWhen": "two-completed-window-misses",
          "completedMissStreak": 0
        },
        "hits": [],
        "covered": false,
        "remainingDraws": 5,
        "nextAction": "watch-current-window",
        "switchSignal": "no-current-draws"
      }
    },
    {
      "source": "am",
      "year": "2022",
      "mode": "rolling-contiguous",
      "poolSize": 8,
      "pool": [
        "03",
        "08",
        "10",
        "19",
        "20",
        "26",
        "48",
        "49"
      ],
      "totalWindows": 361,
      "coveredWindows": 299,
      "missCount": 62,
      "hitRate": 82.83,
      "fullCovered": false,
      "missWindows": [
        {
          "start": 42,
          "end": 46,
          "nums": [
            "11",
            "21",
            "35",
            "39",
            "43"
          ]
        },
        {
          "start": 53,
          "end": 57,
          "nums": [
            "02",
            "27",
            "29",
            "40"
          ]
        },
        {
          "start": 54,
          "end": 58,
          "nums": [
            "02",
            "16",
            "27",
            "29",
            "40"
          ]
        },
        {
          "start": 55,
          "end": 59,
          "nums": [
            "16",
            "27",
            "28",
            "29",
            "40"
          ]
        },
        {
          "start": 63,
          "end": 67,
          "nums": [
            "02",
            "06",
            "07",
            "12",
            "40"
          ]
        },
        {
          "start": 74,
          "end": 78,
          "nums": [
            "02",
            "23",
            "31",
            "32",
            "46"
          ]
        },
        {
          "start": 75,
          "end": 79,
          "nums": [
            "23",
            "28",
            "31",
            "32",
            "46"
          ]
        },
        {
          "start": 76,
          "end": 80,
          "nums": [
            "22",
            "23",
            "28",
            "31",
            "46"
          ]
        },
        {
          "start": 82,
          "end": 86,
          "nums": [
            "04",
            "06",
            "13",
            "34",
            "45"
          ]
        },
        {
          "start": 103,
          "end": 107,
          "nums": [
            "14",
            "22",
            "34",
            "36"
          ]
        },
        {
          "start": 104,
          "end": 108,
          "nums": [
            "14",
            "22",
            "34",
            "36",
            "40"
          ]
        },
        {
          "start": 105,
          "end": 109,
          "nums": [
            "14",
            "22",
            "34",
            "40",
            "43"
          ]
        },
        {
          "start": 106,
          "end": 110,
          "nums": [
            "14",
            "16",
            "34",
            "40",
            "43"
          ]
        },
        {
          "start": 112,
          "end": 116,
          "nums": [
            "09",
            "11",
            "21",
            "27",
            "46"
          ]
        },
        {
          "start": 113,
          "end": 117,
          "nums": [
            "09",
            "11",
            "16",
            "27",
            "46"
          ]
        },
        {
          "start": 114,
          "end": 118,
          "nums": [
            "11",
            "16",
            "27",
            "34",
            "46"
          ]
        },
        {
          "start": 115,
          "end": 119,
          "nums": [
            "11",
            "16",
            "32",
            "34",
            "46"
          ]
        },
        {
          "start": 116,
          "end": 120,
          "nums": [
            "16",
            "32",
            "34",
            "46"
          ]
        },
        {
          "start": 117,
          "end": 121,
          "nums": [
            "16",
            "32",
            "34",
            "36"
          ]
        },
        {
          "start": 118,
          "end": 122,
          "nums": [
            "16",
            "32",
            "34",
            "36"
          ]
        },
        {
          "start": 119,
          "end": 123,
          "nums": [
            "16",
            "17",
            "32",
            "36"
          ]
        },
        {
          "start": 120,
          "end": 124,
          "nums": [
            "16",
            "17",
            "32",
            "36",
            "46"
          ]
        },
        {
          "start": 141,
          "end": 145,
          "nums": [
            "02",
            "06",
            "27",
            "28"
          ]
        },
        {
          "start": 142,
          "end": 146,
          "nums": [
            "02",
            "06",
            "17",
            "28"
          ]
        },
        {
          "start": 143,
          "end": 147,
          "nums": [
            "02",
            "06",
            "17",
            "28",
            "42"
          ]
        },
        {
          "start": 144,
          "end": 148,
          "nums": [
            "04",
            "06",
            "17",
            "28",
            "42"
          ]
        },
        {
          "start": 145,
          "end": 149,
          "nums": [
            "04",
            "06",
            "17",
            "42",
            "47"
          ]
        },
        {
          "start": 146,
          "end": 150,
          "nums": [
            "04",
            "17",
            "41",
            "42",
            "47"
          ]
        },
        {
          "start": 147,
          "end": 151,
          "nums": [
            "04",
            "05",
            "41",
            "42",
            "47"
          ]
        },
        {
          "start": 148,
          "end": 152,
          "nums": [
            "04",
            "05",
            "14",
            "41",
            "47"
          ]
        },
        {
          "start": 154,
          "end": 158,
          "nums": [
            "12",
            "16",
            "18",
            "30",
            "35"
          ]
        },
        {
          "start": 196,
          "end": 200,
          "nums": [
            "13",
            "29",
            "35",
            "39"
          ]
        },
        {
          "start": 210,
          "end": 214,
          "nums": [
            "18",
            "39",
            "41",
            "42",
            "44"
          ]
        },
        {
          "start": 216,
          "end": 220,
          "nums": [
            "15",
            "18",
            "25",
            "41",
            "47"
          ]
        },
        {
          "start": 217,
          "end": 221,
          "nums": [
            "15",
            "18",
            "25",
            "41",
            "47"
          ]
        },
        {
          "start": 218,
          "end": 222,
          "nums": [
            "15",
            "18",
            "24",
            "41",
            "47"
          ]
        },
        {
          "start": 219,
          "end": 223,
          "nums": [
            "04",
            "15",
            "24",
            "41",
            "47"
          ]
        },
        {
          "start": 220,
          "end": 224,
          "nums": [
            "04",
            "15",
            "24",
            "47"
          ]
        },
        {
          "start": 226,
          "end": 230,
          "nums": [
            "35",
            "39",
            "41",
            "47"
          ]
        },
        {
          "start": 227,
          "end": 231,
          "nums": [
            "15",
            "35",
            "39",
            "41"
          ]
        },
        {
          "start": 228,
          "end": 232,
          "nums": [
            "15",
            "22",
            "35",
            "39",
            "41"
          ]
        },
        {
          "start": 229,
          "end": 233,
          "nums": [
            "15",
            "22",
            "39",
            "41"
          ]
        },
        {
          "start": 230,
          "end": 234,
          "nums": [
            "15",
            "22",
            "31",
            "41"
          ]
        },
        {
          "start": 231,
          "end": 235,
          "nums": [
            "15",
            "22",
            "31",
            "41"
          ]
        },
        {
          "start": 232,
          "end": 236,
          "nums": [
            "09",
            "22",
            "31",
            "41"
          ]
        },
        {
          "start": 233,
          "end": 237,
          "nums": [
            "09",
            "27",
            "31",
            "41"
          ]
        },
        {
          "start": 249,
          "end": 253,
          "nums": [
            "05",
            "13",
            "21",
            "25",
            "38"
          ]
        },
        {
          "start": 250,
          "end": 254,
          "nums": [
            "05",
            "21",
            "25",
            "38",
            "43"
          ]
        },
        {
          "start": 266,
          "end": 270,
          "nums": [
            "04",
            "09",
            "21",
            "45"
          ]
        },
        {
          "start": 267,
          "end": 271,
          "nums": [
            "01",
            "04",
            "09",
            "21"
          ]
        },
        {
          "start": 268,
          "end": 272,
          "nums": [
            "01",
            "04",
            "07",
            "21"
          ]
        },
        {
          "start": 269,
          "end": 273,
          "nums": [
            "01",
            "04",
            "07",
            "21",
            "47"
          ]
        },
        {
          "start": 282,
          "end": 286,
          "nums": [
            "09",
            "18",
            "28",
            "37",
            "40"
          ]
        },
        {
          "start": 283,
          "end": 287,
          "nums": [
            "09",
            "18",
            "37",
            "40",
            "43"
          ]
        },
        {
          "start": 300,
          "end": 304,
          "nums": [
            "02",
            "09",
            "23",
            "42",
            "44"
          ]
        },
        {
          "start": 306,
          "end": 310,
          "nums": [
            "30",
            "33",
            "36",
            "46"
          ]
        },
        {
          "start": 314,
          "end": 318,
          "nums": [
            "11",
            "14",
            "15",
            "38",
            "44"
          ]
        },
        {
          "start": 320,
          "end": 324,
          "nums": [
            "01",
            "05",
            "17",
            "38"
          ]
        },
        {
          "start": 326,
          "end": 330,
          "nums": [
            "11",
            "30",
            "31",
            "38"
          ]
        },
        {
          "start": 327,
          "end": 331,
          "nums": [
            "11",
            "29",
            "30",
            "31",
            "38"
          ]
        },
        {
          "start": 336,
          "end": 340,
          "nums": [
            "01",
            "06",
            "21",
            "29",
            "37"
          ]
        },
        {
          "start": 337,
          "end": 341,
          "nums": [
            "06",
            "07",
            "21",
            "29",
            "37"
          ]
        }
      ],
      "phasePlan": null,
      "presetThreePhasePlan": null,
      "walkForwardPlan": null,
      "crossYearWalkForwardPlan": null,
      "currentWindow": null
    },
    {
      "source": "am",
      "year": "2023",
      "mode": "fixed-block",
      "poolSize": 8,
      "pool": [
        "01",
        "04",
        "06",
        "10",
        "23",
        "28",
        "29",
        "32"
      ],
      "totalWindows": 73,
      "coveredWindows": 63,
      "missCount": 10,
      "hitRate": 86.3,
      "fullCovered": false,
      "missWindows": [
        {
          "start": 11,
          "end": 15,
          "nums": [
            "12",
            "13",
            "15",
            "16",
            "49"
          ]
        },
        {
          "start": 21,
          "end": 25,
          "nums": [
            "07",
            "09",
            "36",
            "40",
            "45"
          ]
        },
        {
          "start": 66,
          "end": 70,
          "nums": [
            "08",
            "20",
            "40",
            "42",
            "48"
          ]
        },
        {
          "start": 76,
          "end": 80,
          "nums": [
            "05",
            "07",
            "19",
            "21",
            "37"
          ]
        },
        {
          "start": 121,
          "end": 125,
          "nums": [
            "21",
            "22",
            "30",
            "35",
            "42"
          ]
        },
        {
          "start": 126,
          "end": 130,
          "nums": [
            "02",
            "11",
            "21",
            "31",
            "35"
          ]
        },
        {
          "start": 151,
          "end": 155,
          "nums": [
            "03",
            "07",
            "12",
            "19",
            "30"
          ]
        },
        {
          "start": 241,
          "end": 245,
          "nums": [
            "18",
            "20",
            "25",
            "37"
          ]
        },
        {
          "start": 261,
          "end": 265,
          "nums": [
            "09",
            "20",
            "25",
            "31",
            "39"
          ]
        },
        {
          "start": 291,
          "end": 295,
          "nums": [
            "20",
            "25",
            "35",
            "44",
            "48"
          ]
        }
      ],
      "phasePlan": {
        "phaseCount": 4,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 105,
            "windowCount": 21,
            "pool": [
              "01",
              "02",
              "05",
              "06",
              "09",
              "12",
              "39",
              "48"
            ],
            "coveredWindows": 21
          },
          {
            "start": 106,
            "end": 235,
            "windowCount": 26,
            "pool": [
              "03",
              "06",
              "10",
              "21",
              "28",
              "43",
              "44",
              "45"
            ],
            "coveredWindows": 26
          },
          {
            "start": 236,
            "end": 340,
            "windowCount": 21,
            "pool": [
              "01",
              "06",
              "13",
              "17",
              "25",
              "26",
              "39",
              "41"
            ],
            "coveredWindows": 21
          },
          {
            "start": 341,
            "end": 365,
            "windowCount": 5,
            "pool": [
              "01",
              "09",
              "10"
            ],
            "coveredWindows": 5
          }
        ]
      },
      "presetThreePhasePlan": {
        "phaseCount": 3,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 115,
            "windowCount": 23,
            "pool": [
              "01",
              "06",
              "09",
              "13",
              "21",
              "36",
              "39",
              "48"
            ],
            "coveredWindows": 23,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 116,
            "end": 230,
            "windowCount": 23,
            "pool": [
              "03",
              "06",
              "10",
              "31",
              "36",
              "38",
              "42",
              "44"
            ],
            "coveredWindows": 23,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 231,
            "end": 365,
            "windowCount": 27,
            "pool": [
              "01",
              "10",
              "13",
              "19",
              "20",
              "34",
              "41",
              "46"
            ],
            "coveredWindows": 27,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          }
        ]
      },
      "walkForwardPlan": {
        "totalWindows": 70,
        "coveredWindows": 32,
        "missCount": 38,
        "hitRate": 45.71,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "basisStart": 1,
            "basisEnd": 5,
            "basisWindowCount": 1,
            "pool": [
              "18"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "basisStart": 1,
            "basisEnd": 10,
            "basisWindowCount": 2,
            "pool": [
              "06",
              "18"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "basisStart": 1,
            "basisEnd": 15,
            "basisWindowCount": 3,
            "pool": [
              "06",
              "12",
              "18"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "basisStart": 1,
            "basisEnd": 20,
            "basisWindowCount": 4,
            "pool": [
              "12",
              "18",
              "26"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "basisStart": 1,
            "basisEnd": 25,
            "basisWindowCount": 5,
            "pool": [
              "09",
              "12",
              "32"
            ],
            "hits": [
              "32"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 31,
            "end": 35,
            "basisStart": 1,
            "basisEnd": 30,
            "basisWindowCount": 6,
            "pool": [
              "09",
              "12",
              "32"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 36,
            "end": 40,
            "basisStart": 1,
            "basisEnd": 35,
            "basisWindowCount": 7,
            "pool": [
              "04",
              "09",
              "12",
              "32"
            ],
            "hits": [
              "04",
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 41,
            "end": 45,
            "basisStart": 1,
            "basisEnd": 40,
            "basisWindowCount": 8,
            "pool": [
              "04",
              "09",
              "12",
              "32"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 46,
            "end": 50,
            "basisStart": 1,
            "basisEnd": 45,
            "basisWindowCount": 9,
            "pool": [
              "09",
              "11",
              "12",
              "32"
            ],
            "hits": [
              "12"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 51,
            "end": 55,
            "basisStart": 1,
            "basisEnd": 50,
            "basisWindowCount": 10,
            "pool": [
              "09",
              "11",
              "12",
              "32"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 56,
            "end": 60,
            "basisStart": 1,
            "basisEnd": 55,
            "basisWindowCount": 11,
            "pool": [
              "04",
              "05",
              "09",
              "12",
              "32"
            ],
            "hits": [
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 61,
            "end": 65,
            "basisStart": 1,
            "basisEnd": 60,
            "basisWindowCount": 12,
            "pool": [
              "02",
              "04",
              "07",
              "16",
              "18",
              "26"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 66,
            "end": 70,
            "basisStart": 1,
            "basisEnd": 65,
            "basisWindowCount": 13,
            "pool": [
              "04",
              "05",
              "09",
              "12",
              "32"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 71,
            "end": 75,
            "basisStart": 1,
            "basisEnd": 70,
            "basisWindowCount": 14,
            "pool": [
              "04",
              "05",
              "08",
              "09",
              "12",
              "32"
            ],
            "hits": [
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 76,
            "end": 80,
            "basisStart": 1,
            "basisEnd": 75,
            "basisWindowCount": 15,
            "pool": [
              "04",
              "05",
              "08",
              "09",
              "12",
              "32"
            ],
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 81,
            "end": 85,
            "basisStart": 1,
            "basisEnd": 80,
            "basisWindowCount": 16,
            "pool": [
              "04",
              "05",
              "08",
              "09",
              "12",
              "32"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 86,
            "end": 90,
            "basisStart": 1,
            "basisEnd": 85,
            "basisWindowCount": 17,
            "pool": [
              "02",
              "05",
              "09",
              "12",
              "39",
              "48"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 91,
            "end": 95,
            "basisStart": 1,
            "basisEnd": 90,
            "basisWindowCount": 18,
            "pool": [
              "02",
              "05",
              "06",
              "09",
              "12",
              "39",
              "48"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 96,
            "end": 100,
            "basisStart": 1,
            "basisEnd": 95,
            "basisWindowCount": 19,
            "pool": [
              "01",
              "02",
              "05",
              "06",
              "09",
              "12",
              "39",
              "48"
            ],
            "hits": [
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 101,
            "end": 105,
            "basisStart": 1,
            "basisEnd": 100,
            "basisWindowCount": 20,
            "pool": [
              "01",
              "04",
              "05",
              "06",
              "12",
              "32",
              "40"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 106,
            "end": 110,
            "basisStart": 1,
            "basisEnd": 105,
            "basisWindowCount": 21,
            "pool": [
              "01",
              "02",
              "05",
              "06",
              "09",
              "12",
              "39",
              "48"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 111,
            "end": 115,
            "basisStart": 1,
            "basisEnd": 110,
            "basisWindowCount": 22,
            "pool": [
              "01",
              "04",
              "05",
              "06",
              "08",
              "12",
              "36",
              "39"
            ],
            "hits": [
              "01"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 121,
            "end": 125,
            "basisStart": 116,
            "basisEnd": 120,
            "basisWindowCount": 1,
            "pool": [
              "01"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 126,
            "end": 130,
            "basisStart": 116,
            "basisEnd": 125,
            "basisWindowCount": 2,
            "pool": [
              "01",
              "21"
            ],
            "hits": [
              "21"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 131,
            "end": 135,
            "basisStart": 116,
            "basisEnd": 130,
            "basisWindowCount": 3,
            "pool": [
              "01",
              "21"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 136,
            "end": 140,
            "basisStart": 116,
            "basisEnd": 135,
            "basisWindowCount": 4,
            "pool": [
              "01",
              "06",
              "21"
            ],
            "hits": [
              "01",
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 141,
            "end": 145,
            "basisStart": 116,
            "basisEnd": 140,
            "basisWindowCount": 5,
            "pool": [
              "01",
              "06",
              "21"
            ],
            "hits": [
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 146,
            "end": 150,
            "basisStart": 116,
            "basisEnd": 145,
            "basisWindowCount": 6,
            "pool": [
              "01",
              "06",
              "21"
            ],
            "hits": [
              "01",
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 151,
            "end": 155,
            "basisStart": 116,
            "basisEnd": 150,
            "basisWindowCount": 7,
            "pool": [
              "01",
              "06",
              "21"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 156,
            "end": 160,
            "basisStart": 116,
            "basisEnd": 155,
            "basisWindowCount": 8,
            "pool": [
              "01",
              "03",
              "06",
              "21"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 161,
            "end": 165,
            "basisStart": 116,
            "basisEnd": 160,
            "basisWindowCount": 9,
            "pool": [
              "03",
              "06",
              "21",
              "44"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 166,
            "end": 170,
            "basisStart": 116,
            "basisEnd": 165,
            "basisWindowCount": 10,
            "pool": [
              "03",
              "05",
              "06",
              "21",
              "44"
            ],
            "hits": [
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 171,
            "end": 175,
            "basisStart": 116,
            "basisEnd": 170,
            "basisWindowCount": 11,
            "pool": [
              "03",
              "05",
              "06",
              "21",
              "44"
            ],
            "hits": [
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 176,
            "end": 180,
            "basisStart": 116,
            "basisEnd": 175,
            "basisWindowCount": 12,
            "pool": [
              "03",
              "05",
              "06",
              "21",
              "44"
            ],
            "hits": [
              "44"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 181,
            "end": 185,
            "basisStart": 116,
            "basisEnd": 180,
            "basisWindowCount": 13,
            "pool": [
              "03",
              "05",
              "06",
              "21",
              "44"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 186,
            "end": 190,
            "basisStart": 116,
            "basisEnd": 185,
            "basisWindowCount": 14,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "21",
              "44"
            ],
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 191,
            "end": 195,
            "basisStart": 116,
            "basisEnd": 190,
            "basisWindowCount": 15,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "21",
              "44"
            ],
            "hits": [
              "08",
              "44"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 196,
            "end": 200,
            "basisStart": 116,
            "basisEnd": 195,
            "basisWindowCount": 16,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "21",
              "44"
            ],
            "hits": [
              "08",
              "44"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 201,
            "end": 205,
            "basisStart": 116,
            "basisEnd": 200,
            "basisWindowCount": 17,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "21",
              "44"
            ],
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 206,
            "end": 210,
            "basisStart": 116,
            "basisEnd": 205,
            "basisWindowCount": 18,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "21",
              "44"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 211,
            "end": 215,
            "basisStart": 116,
            "basisEnd": 210,
            "basisWindowCount": 19,
            "pool": [
              "03",
              "05",
              "06",
              "07",
              "08",
              "21",
              "44"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 216,
            "end": 220,
            "basisStart": 116,
            "basisEnd": 215,
            "basisWindowCount": 20,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "21",
              "28",
              "44"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 221,
            "end": 225,
            "basisStart": 116,
            "basisEnd": 220,
            "basisWindowCount": 21,
            "pool": [
              "03",
              "06",
              "08",
              "10",
              "21",
              "28",
              "44"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 226,
            "end": 230,
            "basisStart": 116,
            "basisEnd": 225,
            "basisWindowCount": 22,
            "pool": [
              "03",
              "06",
              "08",
              "09",
              "10",
              "21",
              "28",
              "44"
            ],
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 236,
            "end": 240,
            "basisStart": 231,
            "basisEnd": 235,
            "basisWindowCount": 1,
            "pool": [
              "04"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 241,
            "end": 245,
            "basisStart": 231,
            "basisEnd": 240,
            "basisWindowCount": 2,
            "pool": [
              "04",
              "14"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 246,
            "end": 250,
            "basisStart": 231,
            "basisEnd": 245,
            "basisWindowCount": 3,
            "pool": [
              "04",
              "14",
              "18"
            ],
            "hits": [
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 251,
            "end": 255,
            "basisStart": 231,
            "basisEnd": 250,
            "basisWindowCount": 4,
            "pool": [
              "13",
              "14",
              "18"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 256,
            "end": 260,
            "basisStart": 231,
            "basisEnd": 255,
            "basisWindowCount": 5,
            "pool": [
              "01",
              "13",
              "14",
              "18"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 261,
            "end": 265,
            "basisStart": 231,
            "basisEnd": 260,
            "basisWindowCount": 6,
            "pool": [
              "09",
              "13",
              "14",
              "18"
            ],
            "hits": [
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 266,
            "end": 270,
            "basisStart": 231,
            "basisEnd": 265,
            "basisWindowCount": 7,
            "pool": [
              "09",
              "13",
              "14",
              "18"
            ],
            "hits": [
              "13"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 271,
            "end": 275,
            "basisStart": 231,
            "basisEnd": 270,
            "basisWindowCount": 8,
            "pool": [
              "09",
              "13",
              "14",
              "18"
            ],
            "hits": [
              "13"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 276,
            "end": 280,
            "basisStart": 231,
            "basisEnd": 275,
            "basisWindowCount": 9,
            "pool": [
              "09",
              "13",
              "14",
              "18"
            ],
            "hits": [
              "18"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 281,
            "end": 285,
            "basisStart": 231,
            "basisEnd": 280,
            "basisWindowCount": 10,
            "pool": [
              "09",
              "13",
              "14",
              "18"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 286,
            "end": 290,
            "basisStart": 231,
            "basisEnd": 285,
            "basisWindowCount": 11,
            "pool": [
              "06",
              "09",
              "13",
              "14",
              "18"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 291,
            "end": 295,
            "basisStart": 231,
            "basisEnd": 290,
            "basisWindowCount": 12,
            "pool": [
              "06",
              "09",
              "13",
              "18",
              "19"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 296,
            "end": 300,
            "basisStart": 231,
            "basisEnd": 295,
            "basisWindowCount": 13,
            "pool": [
              "06",
              "09",
              "13",
              "18",
              "19",
              "20"
            ],
            "hits": [
              "20"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 301,
            "end": 305,
            "basisStart": 231,
            "basisEnd": 300,
            "basisWindowCount": 14,
            "pool": [
              "06",
              "09",
              "13",
              "14",
              "20",
              "39"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 306,
            "end": 310,
            "basisStart": 231,
            "basisEnd": 305,
            "basisWindowCount": 15,
            "pool": [
              "06",
              "09",
              "13",
              "14",
              "25",
              "39"
            ],
            "hits": [
              "13"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 311,
            "end": 315,
            "basisStart": 231,
            "basisEnd": 310,
            "basisWindowCount": 16,
            "pool": [
              "06",
              "08",
              "13",
              "19",
              "20",
              "34"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 316,
            "end": 320,
            "basisStart": 231,
            "basisEnd": 315,
            "basisWindowCount": 17,
            "pool": [
              "06",
              "10",
              "13",
              "19",
              "20",
              "34"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 321,
            "end": 325,
            "basisStart": 231,
            "basisEnd": 320,
            "basisWindowCount": 18,
            "pool": [
              "06",
              "10",
              "13",
              "20",
              "23",
              "34"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 326,
            "end": 330,
            "basisStart": 231,
            "basisEnd": 325,
            "basisWindowCount": 19,
            "pool": [
              "10",
              "13",
              "19",
              "20",
              "34",
              "41"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 331,
            "end": 335,
            "basisStart": 231,
            "basisEnd": 330,
            "basisWindowCount": 20,
            "pool": [
              "01",
              "10",
              "13",
              "19",
              "20",
              "34",
              "41"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 336,
            "end": 340,
            "basisStart": 231,
            "basisEnd": 335,
            "basisWindowCount": 21,
            "pool": [
              "01",
              "06",
              "10",
              "13",
              "19",
              "20",
              "23",
              "34"
            ],
            "hits": [
              "10"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 341,
            "end": 345,
            "basisStart": 231,
            "basisEnd": 340,
            "basisWindowCount": 22,
            "pool": [
              "01",
              "06",
              "10",
              "13",
              "19",
              "20",
              "23",
              "34"
            ],
            "hits": [
              "01",
              "34"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 346,
            "end": 350,
            "basisStart": 231,
            "basisEnd": 345,
            "basisWindowCount": 23,
            "pool": [
              "01",
              "06",
              "10",
              "13",
              "19",
              "20",
              "23",
              "34"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 351,
            "end": 355,
            "basisStart": 231,
            "basisEnd": 350,
            "basisWindowCount": 24,
            "pool": [
              "01",
              "06",
              "09",
              "10",
              "13",
              "15",
              "19",
              "20"
            ],
            "hits": [
              "10",
              "13"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 356,
            "end": 360,
            "basisStart": 231,
            "basisEnd": 355,
            "basisWindowCount": 25,
            "pool": [
              "01",
              "06",
              "09",
              "10",
              "13",
              "15",
              "19",
              "20"
            ],
            "hits": [
              "01"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 361,
            "end": 365,
            "basisStart": 231,
            "basisEnd": 360,
            "basisWindowCount": 26,
            "pool": [
              "01",
              "13",
              "15",
              "19",
              "20",
              "29",
              "41",
              "46"
            ],
            "hits": [
              "01",
              "19"
            ],
            "covered": true
          }
        ]
      },
      "crossYearWalkForwardPlan": {
        "totalWindows": 70,
        "coveredWindows": 46,
        "missCount": 24,
        "hitRate": 65.71,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "pool": [
              "03",
              "08",
              "09",
              "10",
              "11",
              "14",
              "18",
              "49"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 1,
              "currentBasisStart": 1,
              "currentBasisEnd": 5
            },
            "hits": [
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "pool": [
              "06",
              "08",
              "09",
              "10",
              "11",
              "14",
              "18",
              "49"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 2,
              "currentBasisStart": 1,
              "currentBasisEnd": 10
            },
            "hits": [
              "49"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "pool": [
              "06",
              "08",
              "09",
              "10",
              "12",
              "14",
              "18",
              "49"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 3,
              "currentBasisStart": 1,
              "currentBasisEnd": 15
            },
            "hits": [
              "49"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "pool": [
              "08",
              "09",
              "10",
              "12",
              "14",
              "18",
              "26",
              "49"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 4,
              "currentBasisStart": 1,
              "currentBasisEnd": 20
            },
            "hits": [
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "pool": [
              "08",
              "09",
              "10",
              "11",
              "12",
              "14",
              "32",
              "49"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 5,
              "currentBasisStart": 1,
              "currentBasisEnd": 25
            },
            "hits": [
              "32"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 31,
            "end": 35,
            "pool": [
              "08",
              "09",
              "10",
              "11",
              "12",
              "14",
              "32",
              "49"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 6,
              "currentBasisStart": 1,
              "currentBasisEnd": 30
            },
            "hits": [
              "11"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 36,
            "end": 40,
            "pool": [
              "04",
              "08",
              "09",
              "10",
              "12",
              "14",
              "32",
              "49"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 7,
              "currentBasisStart": 1,
              "currentBasisEnd": 35
            },
            "hits": [
              "04",
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 41,
            "end": 45,
            "pool": [
              "04",
              "08",
              "09",
              "10",
              "12",
              "14",
              "32",
              "49"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 8,
              "currentBasisStart": 1,
              "currentBasisEnd": 40
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 46,
            "end": 50,
            "pool": [
              "08",
              "09",
              "10",
              "11",
              "12",
              "14",
              "32",
              "49"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 9,
              "currentBasisStart": 1,
              "currentBasisEnd": 45
            },
            "hits": [
              "12"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 51,
            "end": 55,
            "pool": [
              "08",
              "09",
              "10",
              "11",
              "12",
              "14",
              "32",
              "49"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 10,
              "currentBasisStart": 1,
              "currentBasisEnd": 50
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 56,
            "end": 60,
            "pool": [
              "04",
              "05",
              "08",
              "09",
              "10",
              "12",
              "14",
              "32"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 11,
              "currentBasisStart": 1,
              "currentBasisEnd": 55
            },
            "hits": [
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 61,
            "end": 65,
            "pool": [
              "02",
              "04",
              "07",
              "08",
              "10",
              "14",
              "16",
              "26"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 12,
              "currentBasisStart": 1,
              "currentBasisEnd": 60
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 66,
            "end": 70,
            "pool": [
              "04",
              "05",
              "08",
              "09",
              "10",
              "12",
              "14",
              "32"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 13,
              "currentBasisStart": 1,
              "currentBasisEnd": 65
            },
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 71,
            "end": 75,
            "pool": [
              "04",
              "05",
              "08",
              "09",
              "10",
              "12",
              "14",
              "32"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 14,
              "currentBasisStart": 1,
              "currentBasisEnd": 70
            },
            "hits": [
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 76,
            "end": 80,
            "pool": [
              "04",
              "05",
              "08",
              "09",
              "10",
              "12",
              "14",
              "32"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 15,
              "currentBasisStart": 1,
              "currentBasisEnd": 75
            },
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 81,
            "end": 85,
            "pool": [
              "04",
              "05",
              "08",
              "09",
              "10",
              "12",
              "14",
              "32"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 16,
              "currentBasisStart": 1,
              "currentBasisEnd": 80
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 86,
            "end": 90,
            "pool": [
              "02",
              "05",
              "08",
              "09",
              "10",
              "12",
              "14",
              "39"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 17,
              "currentBasisStart": 1,
              "currentBasisEnd": 85
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 91,
            "end": 95,
            "pool": [
              "02",
              "06",
              "08",
              "09",
              "10",
              "12",
              "14",
              "39"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 18,
              "currentBasisStart": 1,
              "currentBasisEnd": 90
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 96,
            "end": 100,
            "pool": [
              "02",
              "06",
              "08",
              "09",
              "10",
              "12",
              "14",
              "39"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 19,
              "currentBasisStart": 1,
              "currentBasisEnd": 95
            },
            "hits": [
              "06",
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 101,
            "end": 105,
            "pool": [
              "04",
              "05",
              "06",
              "08",
              "10",
              "12",
              "14",
              "32"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 20,
              "currentBasisStart": 1,
              "currentBasisEnd": 100
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 106,
            "end": 110,
            "pool": [
              "02",
              "06",
              "08",
              "09",
              "10",
              "12",
              "14",
              "39"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 21,
              "currentBasisStart": 1,
              "currentBasisEnd": 105
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 111,
            "end": 115,
            "pool": [
              "04",
              "05",
              "06",
              "08",
              "10",
              "12",
              "14",
              "39"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 22,
              "currentBasisStart": 1,
              "currentBasisEnd": 110
            },
            "hits": [
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 121,
            "end": 125,
            "pool": [
              "01",
              "04",
              "05",
              "14",
              "16",
              "28",
              "35",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 1,
              "currentBasisStart": 116,
              "currentBasisEnd": 120
            },
            "hits": [
              "35"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 126,
            "end": 130,
            "pool": [
              "01",
              "04",
              "05",
              "16",
              "21",
              "28",
              "35",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 2,
              "currentBasisStart": 116,
              "currentBasisEnd": 125
            },
            "hits": [
              "21",
              "35"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 131,
            "end": 135,
            "pool": [
              "01",
              "04",
              "05",
              "16",
              "21",
              "28",
              "35",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 3,
              "currentBasisStart": 116,
              "currentBasisEnd": 130
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 136,
            "end": 140,
            "pool": [
              "01",
              "04",
              "05",
              "06",
              "16",
              "21",
              "35",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 4,
              "currentBasisStart": 116,
              "currentBasisEnd": 135
            },
            "hits": [
              "01",
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 141,
            "end": 145,
            "pool": [
              "01",
              "04",
              "05",
              "06",
              "16",
              "21",
              "35",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 5,
              "currentBasisStart": 116,
              "currentBasisEnd": 140
            },
            "hits": [
              "05",
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 146,
            "end": 150,
            "pool": [
              "01",
              "04",
              "05",
              "06",
              "16",
              "21",
              "35",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 6,
              "currentBasisStart": 116,
              "currentBasisEnd": 145
            },
            "hits": [
              "01",
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 151,
            "end": 155,
            "pool": [
              "01",
              "04",
              "05",
              "06",
              "16",
              "21",
              "35",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 7,
              "currentBasisStart": 116,
              "currentBasisEnd": 150
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 156,
            "end": 160,
            "pool": [
              "01",
              "03",
              "04",
              "05",
              "06",
              "16",
              "21",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 8,
              "currentBasisStart": 116,
              "currentBasisEnd": 155
            },
            "hits": [
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 161,
            "end": 165,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "16",
              "21",
              "39",
              "44"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 9,
              "currentBasisStart": 116,
              "currentBasisEnd": 160
            },
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 166,
            "end": 170,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "16",
              "21",
              "39",
              "44"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 10,
              "currentBasisStart": 116,
              "currentBasisEnd": 165
            },
            "hits": [
              "04",
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 171,
            "end": 175,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "16",
              "21",
              "39",
              "44"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 11,
              "currentBasisStart": 116,
              "currentBasisEnd": 170
            },
            "hits": [
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 176,
            "end": 180,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "16",
              "21",
              "39",
              "44"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 12,
              "currentBasisStart": 116,
              "currentBasisEnd": 175
            },
            "hits": [
              "04",
              "44"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 181,
            "end": 185,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "16",
              "21",
              "39",
              "44"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 13,
              "currentBasisStart": 116,
              "currentBasisEnd": 180
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 186,
            "end": 190,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "08",
              "16",
              "21",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 14,
              "currentBasisStart": 116,
              "currentBasisEnd": 185
            },
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 191,
            "end": 195,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "08",
              "16",
              "21",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 15,
              "currentBasisStart": 116,
              "currentBasisEnd": 190
            },
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 196,
            "end": 200,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "08",
              "16",
              "21",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 16,
              "currentBasisStart": 116,
              "currentBasisEnd": 195
            },
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 201,
            "end": 205,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "08",
              "16",
              "21",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 17,
              "currentBasisStart": 116,
              "currentBasisEnd": 200
            },
            "hits": [
              "03",
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 206,
            "end": 210,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "08",
              "16",
              "21",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 18,
              "currentBasisStart": 116,
              "currentBasisEnd": 205
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 211,
            "end": 215,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "07",
              "08",
              "21",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 19,
              "currentBasisStart": 116,
              "currentBasisEnd": 210
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 216,
            "end": 220,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "08",
              "21",
              "28",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 20,
              "currentBasisStart": 116,
              "currentBasisEnd": 215
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 221,
            "end": 225,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "08",
              "21",
              "28",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 21,
              "currentBasisStart": 116,
              "currentBasisEnd": 220
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 226,
            "end": 230,
            "pool": [
              "03",
              "04",
              "05",
              "08",
              "09",
              "21",
              "28",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 22,
              "currentBasisStart": 116,
              "currentBasisEnd": 225
            },
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 236,
            "end": 240,
            "pool": [
              "01",
              "03",
              "04",
              "05",
              "09",
              "10",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 1,
              "currentBasisStart": 231,
              "currentBasisEnd": 235
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 241,
            "end": 245,
            "pool": [
              "03",
              "04",
              "05",
              "09",
              "10",
              "14",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 2,
              "currentBasisStart": 231,
              "currentBasisEnd": 240
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 246,
            "end": 250,
            "pool": [
              "04",
              "05",
              "09",
              "10",
              "14",
              "18",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 3,
              "currentBasisStart": 231,
              "currentBasisEnd": 245
            },
            "hits": [
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 251,
            "end": 255,
            "pool": [
              "03",
              "05",
              "09",
              "10",
              "13",
              "14",
              "18",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 4,
              "currentBasisStart": 231,
              "currentBasisEnd": 250
            },
            "hits": [
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 256,
            "end": 260,
            "pool": [
              "01",
              "05",
              "09",
              "10",
              "13",
              "14",
              "18",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 5,
              "currentBasisStart": 231,
              "currentBasisEnd": 255
            },
            "hits": [
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 261,
            "end": 265,
            "pool": [
              "03",
              "05",
              "09",
              "10",
              "13",
              "14",
              "18",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 6,
              "currentBasisStart": 231,
              "currentBasisEnd": 260
            },
            "hits": [
              "09",
              "39"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 266,
            "end": 270,
            "pool": [
              "03",
              "05",
              "09",
              "10",
              "13",
              "14",
              "18",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 7,
              "currentBasisStart": 231,
              "currentBasisEnd": 265
            },
            "hits": [
              "03",
              "13"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 271,
            "end": 275,
            "pool": [
              "03",
              "05",
              "09",
              "10",
              "13",
              "14",
              "18",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 8,
              "currentBasisStart": 231,
              "currentBasisEnd": 270
            },
            "hits": [
              "10",
              "13",
              "39"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 276,
            "end": 280,
            "pool": [
              "03",
              "05",
              "09",
              "10",
              "13",
              "14",
              "18",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 9,
              "currentBasisStart": 231,
              "currentBasisEnd": 275
            },
            "hits": [
              "10",
              "18",
              "39"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 281,
            "end": 285,
            "pool": [
              "03",
              "05",
              "09",
              "10",
              "13",
              "14",
              "18",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 10,
              "currentBasisStart": 231,
              "currentBasisEnd": 280
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 286,
            "end": 290,
            "pool": [
              "05",
              "06",
              "09",
              "10",
              "13",
              "14",
              "18",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 11,
              "currentBasisStart": 231,
              "currentBasisEnd": 285
            },
            "hits": [
              "39"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 291,
            "end": 295,
            "pool": [
              "05",
              "06",
              "09",
              "10",
              "13",
              "18",
              "19",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 12,
              "currentBasisStart": 231,
              "currentBasisEnd": 290
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 296,
            "end": 300,
            "pool": [
              "05",
              "09",
              "10",
              "13",
              "18",
              "19",
              "20",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 13,
              "currentBasisStart": 231,
              "currentBasisEnd": 295
            },
            "hits": [
              "20",
              "39"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 301,
            "end": 305,
            "pool": [
              "05",
              "06",
              "09",
              "10",
              "13",
              "14",
              "20",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 14,
              "currentBasisStart": 231,
              "currentBasisEnd": 300
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 306,
            "end": 310,
            "pool": [
              "05",
              "06",
              "09",
              "10",
              "13",
              "14",
              "25",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 15,
              "currentBasisStart": 231,
              "currentBasisEnd": 305
            },
            "hits": [
              "13"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 311,
            "end": 315,
            "pool": [
              "05",
              "08",
              "09",
              "10",
              "13",
              "19",
              "20",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 16,
              "currentBasisStart": 231,
              "currentBasisEnd": 310
            },
            "hits": [
              "05",
              "10"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 316,
            "end": 320,
            "pool": [
              "05",
              "09",
              "10",
              "13",
              "19",
              "20",
              "34",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 17,
              "currentBasisStart": 231,
              "currentBasisEnd": 315
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 321,
            "end": 325,
            "pool": [
              "05",
              "09",
              "10",
              "13",
              "20",
              "23",
              "34",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 18,
              "currentBasisStart": 231,
              "currentBasisEnd": 320
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 326,
            "end": 330,
            "pool": [
              "05",
              "09",
              "10",
              "13",
              "19",
              "20",
              "39",
              "41"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 19,
              "currentBasisStart": 231,
              "currentBasisEnd": 325
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 331,
            "end": 335,
            "pool": [
              "01",
              "05",
              "09",
              "10",
              "13",
              "20",
              "39",
              "41"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 20,
              "currentBasisStart": 231,
              "currentBasisEnd": 330
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 336,
            "end": 340,
            "pool": [
              "01",
              "05",
              "09",
              "10",
              "13",
              "19",
              "20",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 21,
              "currentBasisStart": 231,
              "currentBasisEnd": 335
            },
            "hits": [
              "10"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 341,
            "end": 345,
            "pool": [
              "01",
              "05",
              "09",
              "10",
              "13",
              "19",
              "20",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 22,
              "currentBasisStart": 231,
              "currentBasisEnd": 340
            },
            "hits": [
              "01",
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 346,
            "end": 350,
            "pool": [
              "01",
              "05",
              "09",
              "10",
              "13",
              "19",
              "20",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 23,
              "currentBasisStart": 231,
              "currentBasisEnd": 345
            },
            "hits": [
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 351,
            "end": 355,
            "pool": [
              "01",
              "05",
              "09",
              "10",
              "13",
              "19",
              "20",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 24,
              "currentBasisStart": 231,
              "currentBasisEnd": 350
            },
            "hits": [
              "10",
              "13"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 356,
            "end": 360,
            "pool": [
              "01",
              "05",
              "09",
              "10",
              "13",
              "19",
              "20",
              "39"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 25,
              "currentBasisStart": 231,
              "currentBasisEnd": 355
            },
            "hits": [
              "01"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 361,
            "end": 365,
            "pool": [
              "01",
              "05",
              "09",
              "10",
              "13",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 26,
              "currentBasisStart": 231,
              "currentBasisEnd": 360
            },
            "hits": [
              "01"
            ],
            "covered": true
          }
        ]
      },
      "currentWindow": {
        "start": 366,
        "end": 370,
        "count": 0,
        "expected": 5,
        "basisStart": null,
        "basisEnd": null,
        "basisWindowCount": 0,
        "pool": [
          "01",
          "04",
          "06",
          "10",
          "23",
          "28",
          "29",
          "32"
        ],
        "crossYearPool": {
          "phase": {
            "start": 1,
            "end": 115
          },
          "pool": [
            "01",
            "06",
            "08",
            "10",
            "23",
            "28",
            "32",
            "49"
          ],
          "basis": {
            "historyYearCount": 2,
            "currentWindowCount": 73,
            "currentBasisStart": 1,
            "currentBasisEnd": 365
          }
        },
        "recommendedPool": [
          "01",
          "04",
          "06",
          "10",
          "23",
          "28",
          "29",
          "32"
        ],
        "recommendationMode": "same-year-stage",
        "comparePools": {
          "sameYearOnly": [
            "04",
            "29"
          ],
          "crossYearOnly": [
            "08",
            "49"
          ],
          "intersection": [
            "01",
            "06",
            "10",
            "23",
            "28",
            "32"
          ]
        },
        "tracking": {
          "status": "watch-current-window",
          "rule": "fixed-8-same-year-stage",
          "noChangeBeforeWindowEnd": true,
          "recalcWhen": "completed-window-miss",
          "stageDecayWhen": "two-completed-window-misses",
          "completedMissStreak": 0
        },
        "hits": [],
        "covered": false,
        "remainingDraws": 5,
        "nextAction": "watch-current-window",
        "switchSignal": "no-current-draws"
      }
    },
    {
      "source": "am",
      "year": "2023",
      "mode": "rolling-contiguous",
      "poolSize": 8,
      "pool": [
        "01",
        "04",
        "06",
        "10",
        "13",
        "20",
        "21",
        "32"
      ],
      "totalWindows": 361,
      "coveredWindows": 293,
      "missCount": 68,
      "hitRate": 81.16,
      "fullCovered": false,
      "missWindows": [
        {
          "start": 2,
          "end": 6,
          "nums": [
            "18",
            "39",
            "41",
            "47"
          ]
        },
        {
          "start": 3,
          "end": 7,
          "nums": [
            "18",
            "26",
            "39",
            "41",
            "47"
          ]
        },
        {
          "start": 9,
          "end": 13,
          "nums": [
            "09",
            "15",
            "16",
            "49"
          ]
        },
        {
          "start": 20,
          "end": 24,
          "nums": [
            "07",
            "36",
            "40",
            "45",
            "49"
          ]
        },
        {
          "start": 21,
          "end": 25,
          "nums": [
            "07",
            "09",
            "36",
            "40",
            "45"
          ]
        },
        {
          "start": 27,
          "end": 31,
          "nums": [
            "02",
            "11",
            "18",
            "35",
            "36"
          ]
        },
        {
          "start": 28,
          "end": 32,
          "nums": [
            "02",
            "11",
            "18",
            "36"
          ]
        },
        {
          "start": 38,
          "end": 42,
          "nums": [
            "05",
            "09",
            "23",
            "30",
            "31"
          ]
        },
        {
          "start": 39,
          "end": 43,
          "nums": [
            "05",
            "09",
            "23",
            "31",
            "39"
          ]
        },
        {
          "start": 40,
          "end": 44,
          "nums": [
            "05",
            "11",
            "23",
            "31",
            "39"
          ]
        },
        {
          "start": 41,
          "end": 45,
          "nums": [
            "05",
            "11",
            "16",
            "23",
            "39"
          ]
        },
        {
          "start": 42,
          "end": 46,
          "nums": [
            "05",
            "11",
            "16",
            "30",
            "39"
          ]
        },
        {
          "start": 43,
          "end": 47,
          "nums": [
            "11",
            "12",
            "16",
            "30",
            "39"
          ]
        },
        {
          "start": 44,
          "end": 48,
          "nums": [
            "02",
            "11",
            "12",
            "16",
            "30"
          ]
        },
        {
          "start": 64,
          "end": 68,
          "nums": [
            "08",
            "09",
            "42",
            "46",
            "48"
          ]
        },
        {
          "start": 78,
          "end": 82,
          "nums": [
            "05",
            "19",
            "25",
            "35",
            "37"
          ]
        },
        {
          "start": 84,
          "end": 88,
          "nums": [
            "27",
            "30",
            "31",
            "37",
            "39"
          ]
        },
        {
          "start": 100,
          "end": 104,
          "nums": [
            "08",
            "23",
            "24",
            "39",
            "47"
          ]
        },
        {
          "start": 101,
          "end": 105,
          "nums": [
            "23",
            "24",
            "33",
            "39",
            "47"
          ]
        },
        {
          "start": 102,
          "end": 106,
          "nums": [
            "16",
            "24",
            "33",
            "39",
            "47"
          ]
        },
        {
          "start": 103,
          "end": 107,
          "nums": [
            "16",
            "24",
            "28",
            "33",
            "39"
          ]
        },
        {
          "start": 124,
          "end": 128,
          "nums": [
            "02",
            "11",
            "22",
            "31",
            "35"
          ]
        },
        {
          "start": 125,
          "end": 129,
          "nums": [
            "02",
            "11",
            "22",
            "31",
            "35"
          ]
        },
        {
          "start": 151,
          "end": 155,
          "nums": [
            "03",
            "07",
            "12",
            "19",
            "30"
          ]
        },
        {
          "start": 152,
          "end": 156,
          "nums": [
            "03",
            "07",
            "12",
            "19",
            "43"
          ]
        },
        {
          "start": 153,
          "end": 157,
          "nums": [
            "03",
            "07",
            "19",
            "43",
            "44"
          ]
        },
        {
          "start": 159,
          "end": 163,
          "nums": [
            "05",
            "14",
            "17",
            "37",
            "42"
          ]
        },
        {
          "start": 180,
          "end": 184,
          "nums": [
            "08",
            "23",
            "34",
            "36",
            "43"
          ]
        },
        {
          "start": 181,
          "end": 185,
          "nums": [
            "08",
            "23",
            "36",
            "43"
          ]
        },
        {
          "start": 187,
          "end": 191,
          "nums": [
            "03",
            "31",
            "46",
            "48"
          ]
        },
        {
          "start": 188,
          "end": 192,
          "nums": [
            "03",
            "44",
            "46",
            "48"
          ]
        },
        {
          "start": 189,
          "end": 193,
          "nums": [
            "03",
            "08",
            "44",
            "46",
            "48"
          ]
        },
        {
          "start": 190,
          "end": 194,
          "nums": [
            "03",
            "08",
            "31",
            "44",
            "48"
          ]
        },
        {
          "start": 191,
          "end": 195,
          "nums": [
            "08",
            "29",
            "31",
            "44",
            "48"
          ]
        },
        {
          "start": 192,
          "end": 196,
          "nums": [
            "08",
            "29",
            "31",
            "44",
            "47"
          ]
        },
        {
          "start": 203,
          "end": 207,
          "nums": [
            "03",
            "11",
            "25",
            "38",
            "49"
          ]
        },
        {
          "start": 204,
          "end": 208,
          "nums": [
            "03",
            "11",
            "28",
            "38",
            "49"
          ]
        },
        {
          "start": 205,
          "end": 209,
          "nums": [
            "11",
            "28",
            "38",
            "40",
            "49"
          ]
        },
        {
          "start": 206,
          "end": 210,
          "nums": [
            "07",
            "28",
            "38",
            "40",
            "49"
          ]
        },
        {
          "start": 207,
          "end": 211,
          "nums": [
            "07",
            "28",
            "40",
            "49"
          ]
        },
        {
          "start": 208,
          "end": 212,
          "nums": [
            "07",
            "28",
            "34",
            "40"
          ]
        },
        {
          "start": 209,
          "end": 213,
          "nums": [
            "07",
            "28",
            "34",
            "40",
            "42"
          ]
        },
        {
          "start": 210,
          "end": 214,
          "nums": [
            "07",
            "14",
            "28",
            "34",
            "42"
          ]
        },
        {
          "start": 211,
          "end": 215,
          "nums": [
            "14",
            "28",
            "34",
            "42",
            "49"
          ]
        },
        {
          "start": 212,
          "end": 216,
          "nums": [
            "14",
            "34",
            "36",
            "42",
            "49"
          ]
        },
        {
          "start": 213,
          "end": 217,
          "nums": [
            "14",
            "18",
            "36",
            "42",
            "49"
          ]
        },
        {
          "start": 214,
          "end": 218,
          "nums": [
            "14",
            "18",
            "19",
            "36",
            "49"
          ]
        },
        {
          "start": 221,
          "end": 225,
          "nums": [
            "09",
            "29",
            "31",
            "38",
            "45"
          ]
        },
        {
          "start": 227,
          "end": 231,
          "nums": [
            "03",
            "29",
            "33",
            "36",
            "45"
          ]
        },
        {
          "start": 236,
          "end": 240,
          "nums": [
            "14",
            "15",
            "17",
            "19",
            "23"
          ]
        },
        {
          "start": 249,
          "end": 253,
          "nums": [
            "09",
            "14",
            "26",
            "29",
            "34"
          ]
        },
        {
          "start": 250,
          "end": 254,
          "nums": [
            "09",
            "14",
            "26",
            "34",
            "49"
          ]
        },
        {
          "start": 256,
          "end": 260,
          "nums": [
            "09",
            "17",
            "29",
            "34",
            "36"
          ]
        },
        {
          "start": 262,
          "end": 266,
          "nums": [
            "02",
            "09",
            "25",
            "31",
            "39"
          ]
        },
        {
          "start": 303,
          "end": 307,
          "nums": [
            "15",
            "16",
            "28",
            "34"
          ]
        },
        {
          "start": 304,
          "end": 308,
          "nums": [
            "16",
            "28",
            "34",
            "48"
          ]
        },
        {
          "start": 305,
          "end": 309,
          "nums": [
            "16",
            "28",
            "34",
            "48"
          ]
        },
        {
          "start": 314,
          "end": 318,
          "nums": [
            "26",
            "29",
            "41",
            "48",
            "49"
          ]
        },
        {
          "start": 315,
          "end": 319,
          "nums": [
            "29",
            "41",
            "42",
            "48",
            "49"
          ]
        },
        {
          "start": 316,
          "end": 320,
          "nums": [
            "23",
            "41",
            "42",
            "48",
            "49"
          ]
        },
        {
          "start": 317,
          "end": 321,
          "nums": [
            "19",
            "23",
            "41",
            "42",
            "49"
          ]
        },
        {
          "start": 329,
          "end": 333,
          "nums": [
            "08",
            "18",
            "35",
            "37",
            "46"
          ]
        },
        {
          "start": 344,
          "end": 348,
          "nums": [
            "07",
            "09",
            "37",
            "46",
            "47"
          ]
        },
        {
          "start": 345,
          "end": 349,
          "nums": [
            "07",
            "09",
            "28",
            "37",
            "46"
          ]
        },
        {
          "start": 346,
          "end": 350,
          "nums": [
            "09",
            "14",
            "28",
            "37",
            "46"
          ]
        },
        {
          "start": 347,
          "end": 351,
          "nums": [
            "14",
            "28",
            "37",
            "44",
            "46"
          ]
        },
        {
          "start": 348,
          "end": 352,
          "nums": [
            "14",
            "28",
            "37",
            "41",
            "44"
          ]
        },
        {
          "start": 359,
          "end": 363,
          "nums": [
            "08",
            "12",
            "19",
            "26",
            "36"
          ]
        }
      ],
      "phasePlan": null,
      "presetThreePhasePlan": null,
      "walkForwardPlan": null,
      "crossYearWalkForwardPlan": null,
      "currentWindow": null
    },
    {
      "source": "am",
      "year": "2024",
      "mode": "fixed-block",
      "poolSize": 8,
      "pool": [
        "04",
        "05",
        "16",
        "20",
        "24",
        "27",
        "40",
        "46"
      ],
      "totalWindows": 73,
      "coveredWindows": 63,
      "missCount": 10,
      "hitRate": 86.3,
      "fullCovered": false,
      "missWindows": [
        {
          "start": 11,
          "end": 15,
          "nums": [
            "11",
            "12",
            "17",
            "33",
            "37"
          ]
        },
        {
          "start": 41,
          "end": 45,
          "nums": [
            "02",
            "15",
            "28",
            "41",
            "42"
          ]
        },
        {
          "start": 46,
          "end": 50,
          "nums": [
            "02",
            "09",
            "30",
            "35",
            "39"
          ]
        },
        {
          "start": 51,
          "end": 55,
          "nums": [
            "09",
            "12",
            "25",
            "31"
          ]
        },
        {
          "start": 86,
          "end": 90,
          "nums": [
            "06",
            "11",
            "13",
            "37",
            "45"
          ]
        },
        {
          "start": 116,
          "end": 120,
          "nums": [
            "10",
            "21",
            "25",
            "29",
            "32"
          ]
        },
        {
          "start": 121,
          "end": 125,
          "nums": [
            "02",
            "12",
            "21",
            "22",
            "36"
          ]
        },
        {
          "start": 126,
          "end": 130,
          "nums": [
            "02",
            "07",
            "17",
            "48",
            "49"
          ]
        },
        {
          "start": 166,
          "end": 170,
          "nums": [
            "10",
            "14",
            "32",
            "45"
          ]
        },
        {
          "start": 216,
          "end": 220,
          "nums": [
            "14",
            "15",
            "21",
            "37"
          ]
        }
      ],
      "phasePlan": {
        "phaseCount": 3,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 105,
            "windowCount": 21,
            "pool": [
              "03",
              "05",
              "06",
              "09",
              "20",
              "28",
              "30",
              "33"
            ],
            "coveredWindows": 21
          },
          {
            "start": 106,
            "end": 255,
            "windowCount": 30,
            "pool": [
              "01",
              "04",
              "14",
              "21",
              "24",
              "25",
              "43",
              "49"
            ],
            "coveredWindows": 30
          },
          {
            "start": 256,
            "end": 365,
            "windowCount": 22,
            "pool": [
              "02",
              "04",
              "11",
              "16",
              "21",
              "27",
              "40",
              "44"
            ],
            "coveredWindows": 22
          }
        ]
      },
      "presetThreePhasePlan": {
        "phaseCount": 3,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 115,
            "windowCount": 23,
            "pool": [
              "05",
              "11",
              "28",
              "29",
              "31",
              "34",
              "35",
              "46"
            ],
            "coveredWindows": 23,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 116,
            "end": 230,
            "windowCount": 23,
            "pool": [
              "01",
              "05",
              "14",
              "21",
              "27",
              "37",
              "43",
              "49"
            ],
            "coveredWindows": 23,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 231,
            "end": 365,
            "windowCount": 27,
            "pool": [
              "01",
              "04",
              "21",
              "24",
              "27",
              "40",
              "41",
              "46"
            ],
            "coveredWindows": 27,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          }
        ]
      },
      "walkForwardPlan": {
        "totalWindows": 70,
        "coveredWindows": 26,
        "missCount": 44,
        "hitRate": 37.14,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "basisStart": 1,
            "basisEnd": 5,
            "basisWindowCount": 1,
            "pool": [
              "06"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "basisStart": 1,
            "basisEnd": 10,
            "basisWindowCount": 2,
            "pool": [
              "06",
              "13"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "basisStart": 1,
            "basisEnd": 15,
            "basisWindowCount": 3,
            "pool": [
              "06",
              "11",
              "13"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "basisStart": 1,
            "basisEnd": 20,
            "basisWindowCount": 4,
            "pool": [
              "06",
              "11",
              "47"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "basisStart": 1,
            "basisEnd": 25,
            "basisWindowCount": 5,
            "pool": [
              "06",
              "11",
              "13",
              "20"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 31,
            "end": 35,
            "basisStart": 1,
            "basisEnd": 30,
            "basisWindowCount": 6,
            "pool": [
              "11",
              "13",
              "16",
              "20"
            ],
            "hits": [
              "11"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 36,
            "end": 40,
            "basisStart": 1,
            "basisEnd": 35,
            "basisWindowCount": 7,
            "pool": [
              "11",
              "13",
              "16",
              "20"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 41,
            "end": 45,
            "basisStart": 1,
            "basisEnd": 40,
            "basisWindowCount": 8,
            "pool": [
              "06",
              "11",
              "20",
              "28"
            ],
            "hits": [
              "28"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 46,
            "end": 50,
            "basisStart": 1,
            "basisEnd": 45,
            "basisWindowCount": 9,
            "pool": [
              "06",
              "11",
              "20",
              "28"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 51,
            "end": 55,
            "basisStart": 1,
            "basisEnd": 50,
            "basisWindowCount": 10,
            "pool": [
              "02",
              "06",
              "11",
              "20",
              "28"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 56,
            "end": 60,
            "basisStart": 1,
            "basisEnd": 55,
            "basisWindowCount": 11,
            "pool": [
              "06",
              "09",
              "11",
              "20",
              "28"
            ],
            "hits": [
              "11"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 61,
            "end": 65,
            "basisStart": 1,
            "basisEnd": 60,
            "basisWindowCount": 12,
            "pool": [
              "06",
              "12",
              "20",
              "28",
              "30"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 66,
            "end": 70,
            "basisStart": 1,
            "basisEnd": 65,
            "basisWindowCount": 13,
            "pool": [
              "06",
              "11",
              "20",
              "28",
              "30",
              "31"
            ],
            "hits": [
              "06",
              "20"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 71,
            "end": 75,
            "basisStart": 1,
            "basisEnd": 70,
            "basisWindowCount": 14,
            "pool": [
              "04",
              "06",
              "12",
              "20",
              "28",
              "30"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 76,
            "end": 80,
            "basisStart": 1,
            "basisEnd": 75,
            "basisWindowCount": 15,
            "pool": [
              "03",
              "04",
              "06",
              "12",
              "20",
              "28",
              "30"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 81,
            "end": 85,
            "basisStart": 1,
            "basisEnd": 80,
            "basisWindowCount": 16,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "12",
              "20",
              "28",
              "30"
            ],
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 86,
            "end": 90,
            "basisStart": 1,
            "basisEnd": 85,
            "basisWindowCount": 17,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "12",
              "20",
              "28",
              "30"
            ],
            "hits": [
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 91,
            "end": 95,
            "basisStart": 1,
            "basisEnd": 90,
            "basisWindowCount": 18,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "12",
              "20",
              "28",
              "30"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 96,
            "end": 100,
            "basisStart": 1,
            "basisEnd": 95,
            "basisWindowCount": 19,
            "pool": [
              "03",
              "05",
              "06",
              "09",
              "20",
              "28",
              "30",
              "33"
            ],
            "hits": [
              "05",
              "28"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 101,
            "end": 105,
            "basisStart": 1,
            "basisEnd": 100,
            "basisWindowCount": 20,
            "pool": [
              "05",
              "06",
              "11",
              "18",
              "28",
              "31",
              "34",
              "35"
            ],
            "hits": [
              "05",
              "35"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 106,
            "end": 110,
            "basisStart": 1,
            "basisEnd": 105,
            "basisWindowCount": 21,
            "pool": [
              "03",
              "05",
              "06",
              "09",
              "20",
              "28",
              "30",
              "33"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 111,
            "end": 115,
            "basisStart": 1,
            "basisEnd": 110,
            "basisWindowCount": 22,
            "pool": [
              "03",
              "05",
              "06",
              "09",
              "11",
              "35",
              "41",
              "46"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 121,
            "end": 125,
            "basisStart": 116,
            "basisEnd": 120,
            "basisWindowCount": 1,
            "pool": [
              "10"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 126,
            "end": 130,
            "basisStart": 116,
            "basisEnd": 125,
            "basisWindowCount": 2,
            "pool": [
              "21"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 131,
            "end": 135,
            "basisStart": 116,
            "basisEnd": 130,
            "basisWindowCount": 3,
            "pool": [
              "02",
              "10"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 136,
            "end": 140,
            "basisStart": 116,
            "basisEnd": 135,
            "basisWindowCount": 4,
            "pool": [
              "02",
              "04",
              "10"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 141,
            "end": 145,
            "basisStart": 116,
            "basisEnd": 140,
            "basisWindowCount": 5,
            "pool": [
              "02",
              "04",
              "10",
              "14"
            ],
            "hits": [
              "02"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 146,
            "end": 150,
            "basisStart": 116,
            "basisEnd": 145,
            "basisWindowCount": 6,
            "pool": [
              "02",
              "04",
              "10",
              "14"
            ],
            "hits": [
              "02"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 151,
            "end": 155,
            "basisStart": 116,
            "basisEnd": 150,
            "basisWindowCount": 7,
            "pool": [
              "02",
              "04",
              "10",
              "14"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 156,
            "end": 160,
            "basisStart": 116,
            "basisEnd": 155,
            "basisWindowCount": 8,
            "pool": [
              "02",
              "04",
              "14",
              "21"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 161,
            "end": 165,
            "basisStart": 116,
            "basisEnd": 160,
            "basisWindowCount": 9,
            "pool": [
              "02",
              "04",
              "14",
              "20",
              "21"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 166,
            "end": 170,
            "basisStart": 116,
            "basisEnd": 165,
            "basisWindowCount": 10,
            "pool": [
              "02",
              "04",
              "10",
              "20",
              "44"
            ],
            "hits": [
              "10"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 171,
            "end": 175,
            "basisStart": 116,
            "basisEnd": 170,
            "basisWindowCount": 11,
            "pool": [
              "02",
              "04",
              "20",
              "32",
              "35"
            ],
            "hits": [
              "32"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 176,
            "end": 180,
            "basisStart": 116,
            "basisEnd": 175,
            "basisWindowCount": 12,
            "pool": [
              "02",
              "04",
              "20",
              "32",
              "35"
            ],
            "hits": [
              "02",
              "20"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 181,
            "end": 185,
            "basisStart": 116,
            "basisEnd": 180,
            "basisWindowCount": 13,
            "pool": [
              "02",
              "04",
              "20",
              "32",
              "35"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 186,
            "end": 190,
            "basisStart": 116,
            "basisEnd": 185,
            "basisWindowCount": 14,
            "pool": [
              "02",
              "04",
              "27",
              "32",
              "35"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 191,
            "end": 195,
            "basisStart": 116,
            "basisEnd": 190,
            "basisWindowCount": 15,
            "pool": [
              "02",
              "27",
              "32",
              "35",
              "46"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 196,
            "end": 200,
            "basisStart": 116,
            "basisEnd": 195,
            "basisWindowCount": 16,
            "pool": [
              "02",
              "04",
              "27",
              "29",
              "32",
              "35"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 201,
            "end": 205,
            "basisStart": 116,
            "basisEnd": 200,
            "basisWindowCount": 17,
            "pool": [
              "02",
              "04",
              "27",
              "32",
              "35",
              "39"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 206,
            "end": 210,
            "basisStart": 116,
            "basisEnd": 205,
            "basisWindowCount": 18,
            "pool": [
              "01",
              "07",
              "14",
              "16",
              "21",
              "25",
              "43"
            ],
            "hits": [
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 211,
            "end": 215,
            "basisStart": 116,
            "basisEnd": 210,
            "basisWindowCount": 19,
            "pool": [
              "01",
              "07",
              "14",
              "16",
              "21",
              "25",
              "43"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 216,
            "end": 220,
            "basisStart": 116,
            "basisEnd": 215,
            "basisWindowCount": 20,
            "pool": [
              "01",
              "04",
              "14",
              "21",
              "25",
              "43",
              "49"
            ],
            "hits": [
              "14",
              "21"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 221,
            "end": 225,
            "basisStart": 116,
            "basisEnd": 220,
            "basisWindowCount": 21,
            "pool": [
              "01",
              "04",
              "14",
              "21",
              "25",
              "43",
              "49"
            ],
            "hits": [
              "01"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 226,
            "end": 230,
            "basisStart": 116,
            "basisEnd": 225,
            "basisWindowCount": 22,
            "pool": [
              "01",
              "04",
              "14",
              "21",
              "25",
              "43",
              "49"
            ],
            "hits": [
              "49"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 236,
            "end": 240,
            "basisStart": 231,
            "basisEnd": 235,
            "basisWindowCount": 1,
            "pool": [
              "02"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 241,
            "end": 245,
            "basisStart": 231,
            "basisEnd": 240,
            "basisWindowCount": 2,
            "pool": [
              "24"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 246,
            "end": 250,
            "basisStart": 231,
            "basisEnd": 245,
            "basisWindowCount": 3,
            "pool": [
              "02",
              "03"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 251,
            "end": 255,
            "basisStart": 231,
            "basisEnd": 250,
            "basisWindowCount": 4,
            "pool": [
              "01",
              "24"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 256,
            "end": 260,
            "basisStart": 231,
            "basisEnd": 255,
            "basisWindowCount": 5,
            "pool": [
              "24",
              "30"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 261,
            "end": 265,
            "basisStart": 231,
            "basisEnd": 260,
            "basisWindowCount": 6,
            "pool": [
              "08",
              "24",
              "30"
            ],
            "hits": [
              "30"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 266,
            "end": 270,
            "basisStart": 231,
            "basisEnd": 265,
            "basisWindowCount": 7,
            "pool": [
              "08",
              "24",
              "30"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 271,
            "end": 275,
            "basisStart": 231,
            "basisEnd": 270,
            "basisWindowCount": 8,
            "pool": [
              "08",
              "11",
              "24",
              "30"
            ],
            "hits": [
              "30"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 276,
            "end": 280,
            "basisStart": 231,
            "basisEnd": 275,
            "basisWindowCount": 9,
            "pool": [
              "08",
              "11",
              "24",
              "30"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 281,
            "end": 285,
            "basisStart": 231,
            "basisEnd": 280,
            "basisWindowCount": 10,
            "pool": [
              "08",
              "22",
              "24",
              "30"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 286,
            "end": 290,
            "basisStart": 231,
            "basisEnd": 285,
            "basisWindowCount": 11,
            "pool": [
              "08",
              "13",
              "22",
              "24",
              "30"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 291,
            "end": 295,
            "basisStart": 231,
            "basisEnd": 290,
            "basisWindowCount": 12,
            "pool": [
              "03",
              "07",
              "08",
              "11",
              "13",
              "30"
            ],
            "hits": [
              "30"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 296,
            "end": 300,
            "basisStart": 231,
            "basisEnd": 295,
            "basisWindowCount": 13,
            "pool": [
              "03",
              "07",
              "08",
              "11",
              "13",
              "30"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 301,
            "end": 305,
            "basisStart": 231,
            "basisEnd": 300,
            "basisWindowCount": 14,
            "pool": [
              "03",
              "07",
              "08",
              "11",
              "21",
              "30"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 306,
            "end": 310,
            "basisStart": 231,
            "basisEnd": 305,
            "basisWindowCount": 15,
            "pool": [
              "11",
              "21",
              "24",
              "30",
              "40"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 311,
            "end": 315,
            "basisStart": 231,
            "basisEnd": 310,
            "basisWindowCount": 16,
            "pool": [
              "21",
              "22",
              "24",
              "30",
              "40"
            ],
            "hits": [
              "21"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 316,
            "end": 320,
            "basisStart": 231,
            "basisEnd": 315,
            "basisWindowCount": 17,
            "pool": [
              "21",
              "22",
              "24",
              "30",
              "40"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 321,
            "end": 325,
            "basisStart": 231,
            "basisEnd": 320,
            "basisWindowCount": 18,
            "pool": [
              "05",
              "21",
              "22",
              "24",
              "30",
              "40"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 326,
            "end": 330,
            "basisStart": 231,
            "basisEnd": 325,
            "basisWindowCount": 19,
            "pool": [
              "03",
              "18",
              "24",
              "27",
              "40",
              "44"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 331,
            "end": 335,
            "basisStart": 231,
            "basisEnd": 330,
            "basisWindowCount": 20,
            "pool": [
              "03",
              "11",
              "18",
              "24",
              "27",
              "40",
              "44"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 336,
            "end": 340,
            "basisStart": 231,
            "basisEnd": 335,
            "basisWindowCount": 21,
            "pool": [
              "04",
              "11",
              "18",
              "24",
              "27",
              "40",
              "44"
            ],
            "hits": [
              "40"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 341,
            "end": 345,
            "basisStart": 231,
            "basisEnd": 340,
            "basisWindowCount": 22,
            "pool": [
              "04",
              "11",
              "18",
              "24",
              "27",
              "40",
              "44"
            ],
            "hits": [
              "18"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 346,
            "end": 350,
            "basisStart": 231,
            "basisEnd": 345,
            "basisWindowCount": 23,
            "pool": [
              "01",
              "03",
              "24",
              "27",
              "40",
              "41",
              "46"
            ],
            "hits": [
              "01",
              "41"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 351,
            "end": 355,
            "basisStart": 231,
            "basisEnd": 350,
            "basisWindowCount": 24,
            "pool": [
              "04",
              "11",
              "18",
              "24",
              "27",
              "40",
              "44"
            ],
            "hits": [
              "27"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 356,
            "end": 360,
            "basisStart": 231,
            "basisEnd": 355,
            "basisWindowCount": 25,
            "pool": [
              "04",
              "11",
              "18",
              "24",
              "27",
              "40",
              "44"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 361,
            "end": 365,
            "basisStart": 231,
            "basisEnd": 360,
            "basisWindowCount": 26,
            "pool": [
              "04",
              "11",
              "13",
              "24",
              "27",
              "40",
              "46"
            ],
            "hits": [
              "04"
            ],
            "covered": true
          }
        ]
      },
      "crossYearWalkForwardPlan": {
        "totalWindows": 70,
        "coveredWindows": 40,
        "missCount": 30,
        "hitRate": 57.14,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "pool": [
              "04",
              "06",
              "08",
              "09",
              "10",
              "12",
              "14",
              "49"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 1,
              "currentBasisStart": 1,
              "currentBasisEnd": 5
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "pool": [
              "04",
              "06",
              "08",
              "10",
              "12",
              "13",
              "14",
              "49"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 2,
              "currentBasisStart": 1,
              "currentBasisEnd": 10
            },
            "hits": [
              "12"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "pool": [
              "04",
              "06",
              "08",
              "10",
              "11",
              "12",
              "13",
              "14"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 3,
              "currentBasisStart": 1,
              "currentBasisEnd": 15
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "pool": [
              "04",
              "06",
              "08",
              "10",
              "11",
              "12",
              "14",
              "47"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 4,
              "currentBasisStart": 1,
              "currentBasisEnd": 20
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "pool": [
              "04",
              "06",
              "08",
              "10",
              "11",
              "12",
              "14",
              "20"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 5,
              "currentBasisStart": 1,
              "currentBasisEnd": 25
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 31,
            "end": 35,
            "pool": [
              "04",
              "08",
              "10",
              "11",
              "12",
              "14",
              "16",
              "20"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 6,
              "currentBasisStart": 1,
              "currentBasisEnd": 30
            },
            "hits": [
              "11"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 36,
            "end": 40,
            "pool": [
              "04",
              "08",
              "10",
              "11",
              "12",
              "14",
              "16",
              "20"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 7,
              "currentBasisStart": 1,
              "currentBasisEnd": 35
            },
            "hits": [
              "10"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 41,
            "end": 45,
            "pool": [
              "04",
              "06",
              "08",
              "10",
              "11",
              "12",
              "14",
              "28"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 8,
              "currentBasisStart": 1,
              "currentBasisEnd": 40
            },
            "hits": [
              "28"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 46,
            "end": 50,
            "pool": [
              "04",
              "06",
              "08",
              "10",
              "11",
              "12",
              "14",
              "28"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 9,
              "currentBasisStart": 1,
              "currentBasisEnd": 45
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 51,
            "end": 55,
            "pool": [
              "04",
              "06",
              "08",
              "10",
              "11",
              "12",
              "14",
              "28"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 10,
              "currentBasisStart": 1,
              "currentBasisEnd": 50
            },
            "hits": [
              "12"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 56,
            "end": 60,
            "pool": [
              "04",
              "06",
              "08",
              "09",
              "10",
              "11",
              "12",
              "14"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 11,
              "currentBasisStart": 1,
              "currentBasisEnd": 55
            },
            "hits": [
              "11"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 61,
            "end": 65,
            "pool": [
              "04",
              "06",
              "08",
              "10",
              "12",
              "14",
              "28",
              "30"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 12,
              "currentBasisStart": 1,
              "currentBasisEnd": 60
            },
            "hits": [
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 66,
            "end": 70,
            "pool": [
              "04",
              "06",
              "08",
              "10",
              "11",
              "12",
              "14",
              "28"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 13,
              "currentBasisStart": 1,
              "currentBasisEnd": 65
            },
            "hits": [
              "06",
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 71,
            "end": 75,
            "pool": [
              "04",
              "06",
              "08",
              "10",
              "12",
              "14",
              "28",
              "30"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 14,
              "currentBasisStart": 1,
              "currentBasisEnd": 70
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 76,
            "end": 80,
            "pool": [
              "03",
              "04",
              "06",
              "08",
              "10",
              "12",
              "14",
              "28"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 15,
              "currentBasisStart": 1,
              "currentBasisEnd": 75
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 81,
            "end": 85,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "08",
              "10",
              "12",
              "14"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 16,
              "currentBasisStart": 1,
              "currentBasisEnd": 80
            },
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 86,
            "end": 90,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "08",
              "10",
              "12",
              "14"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 17,
              "currentBasisStart": 1,
              "currentBasisEnd": 85
            },
            "hits": [
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 91,
            "end": 95,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "08",
              "10",
              "12",
              "14"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 18,
              "currentBasisStart": 1,
              "currentBasisEnd": 90
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 96,
            "end": 100,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "08",
              "09",
              "10",
              "12"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 19,
              "currentBasisStart": 1,
              "currentBasisEnd": 95
            },
            "hits": [
              "05",
              "10"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 101,
            "end": 105,
            "pool": [
              "04",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12",
              "14"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 20,
              "currentBasisStart": 1,
              "currentBasisEnd": 100
            },
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 106,
            "end": 110,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "08",
              "09",
              "10",
              "12"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 21,
              "currentBasisStart": 1,
              "currentBasisEnd": 105
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 111,
            "end": 115,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "09",
              "10",
              "11",
              "12"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 22,
              "currentBasisStart": 1,
              "currentBasisEnd": 110
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 121,
            "end": 125,
            "pool": [
              "03",
              "04",
              "05",
              "08",
              "10",
              "21",
              "28",
              "39"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 1,
              "currentBasisStart": 116,
              "currentBasisEnd": 120
            },
            "hits": [
              "21"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 126,
            "end": 130,
            "pool": [
              "03",
              "04",
              "05",
              "08",
              "16",
              "21",
              "28",
              "39"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 2,
              "currentBasisStart": 116,
              "currentBasisEnd": 125
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 131,
            "end": 135,
            "pool": [
              "02",
              "03",
              "04",
              "08",
              "10",
              "21",
              "28",
              "39"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 3,
              "currentBasisStart": 116,
              "currentBasisEnd": 130
            },
            "hits": [
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 136,
            "end": 140,
            "pool": [
              "02",
              "03",
              "04",
              "08",
              "10",
              "21",
              "28",
              "39"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 4,
              "currentBasisStart": 116,
              "currentBasisEnd": 135
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 141,
            "end": 145,
            "pool": [
              "02",
              "03",
              "04",
              "08",
              "10",
              "14",
              "28",
              "39"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 5,
              "currentBasisStart": 116,
              "currentBasisEnd": 140
            },
            "hits": [
              "02"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 146,
            "end": 150,
            "pool": [
              "02",
              "04",
              "08",
              "10",
              "14",
              "16",
              "28",
              "39"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 6,
              "currentBasisStart": 116,
              "currentBasisEnd": 145
            },
            "hits": [
              "02"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 151,
            "end": 155,
            "pool": [
              "02",
              "04",
              "08",
              "10",
              "14",
              "16",
              "28",
              "39"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 7,
              "currentBasisStart": 116,
              "currentBasisEnd": 150
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 156,
            "end": 160,
            "pool": [
              "02",
              "04",
              "08",
              "14",
              "16",
              "21",
              "28",
              "39"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 8,
              "currentBasisStart": 116,
              "currentBasisEnd": 155
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 161,
            "end": 165,
            "pool": [
              "02",
              "04",
              "08",
              "14",
              "16",
              "21",
              "28",
              "39"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 9,
              "currentBasisStart": 116,
              "currentBasisEnd": 160
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 166,
            "end": 170,
            "pool": [
              "02",
              "03",
              "04",
              "08",
              "10",
              "16",
              "21",
              "44"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 10,
              "currentBasisStart": 116,
              "currentBasisEnd": 165
            },
            "hits": [
              "10"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 171,
            "end": 175,
            "pool": [
              "02",
              "03",
              "04",
              "08",
              "16",
              "21",
              "28",
              "35"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 11,
              "currentBasisStart": 116,
              "currentBasisEnd": 170
            },
            "hits": [
              "16"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 176,
            "end": 180,
            "pool": [
              "02",
              "03",
              "04",
              "08",
              "16",
              "21",
              "28",
              "35"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 12,
              "currentBasisStart": 116,
              "currentBasisEnd": 175
            },
            "hits": [
              "02",
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 181,
            "end": 185,
            "pool": [
              "02",
              "03",
              "04",
              "08",
              "16",
              "21",
              "28",
              "35"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 13,
              "currentBasisStart": 116,
              "currentBasisEnd": 180
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 186,
            "end": 190,
            "pool": [
              "02",
              "03",
              "04",
              "08",
              "16",
              "21",
              "28",
              "35"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 14,
              "currentBasisStart": 116,
              "currentBasisEnd": 185
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 191,
            "end": 195,
            "pool": [
              "02",
              "03",
              "04",
              "08",
              "16",
              "21",
              "35",
              "39"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 15,
              "currentBasisStart": 116,
              "currentBasisEnd": 190
            },
            "hits": [
              "04",
              "21",
              "39"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 196,
            "end": 200,
            "pool": [
              "02",
              "03",
              "04",
              "08",
              "16",
              "21",
              "35",
              "39"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 16,
              "currentBasisStart": 116,
              "currentBasisEnd": 195
            },
            "hits": [
              "16",
              "39"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 201,
            "end": 205,
            "pool": [
              "02",
              "03",
              "04",
              "08",
              "16",
              "21",
              "35",
              "39"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 17,
              "currentBasisStart": 116,
              "currentBasisEnd": 200
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 206,
            "end": 210,
            "pool": [
              "01",
              "03",
              "04",
              "07",
              "14",
              "16",
              "21",
              "39"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 18,
              "currentBasisStart": 116,
              "currentBasisEnd": 205
            },
            "hits": [
              "04",
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 211,
            "end": 215,
            "pool": [
              "01",
              "03",
              "04",
              "07",
              "14",
              "16",
              "21",
              "39"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 19,
              "currentBasisStart": 116,
              "currentBasisEnd": 210
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 216,
            "end": 220,
            "pool": [
              "01",
              "03",
              "04",
              "05",
              "14",
              "16",
              "21",
              "39"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 20,
              "currentBasisStart": 116,
              "currentBasisEnd": 215
            },
            "hits": [
              "14",
              "21"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 221,
            "end": 225,
            "pool": [
              "01",
              "03",
              "04",
              "05",
              "14",
              "16",
              "21",
              "39"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 21,
              "currentBasisStart": 116,
              "currentBasisEnd": 220
            },
            "hits": [
              "01",
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 226,
            "end": 230,
            "pool": [
              "01",
              "03",
              "04",
              "05",
              "14",
              "16",
              "21",
              "39"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 22,
              "currentBasisStart": 116,
              "currentBasisEnd": 225
            },
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 236,
            "end": 240,
            "pool": [
              "01",
              "02",
              "05",
              "09",
              "10",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 1,
              "currentBasisStart": 231,
              "currentBasisEnd": 235
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 241,
            "end": 245,
            "pool": [
              "01",
              "05",
              "09",
              "10",
              "24",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 2,
              "currentBasisStart": 231,
              "currentBasisEnd": 240
            },
            "hits": [
              "01"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 246,
            "end": 250,
            "pool": [
              "01",
              "03",
              "05",
              "09",
              "10",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 3,
              "currentBasisStart": 231,
              "currentBasisEnd": 245
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 251,
            "end": 255,
            "pool": [
              "01",
              "05",
              "09",
              "10",
              "24",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 4,
              "currentBasisStart": 231,
              "currentBasisEnd": 250
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 256,
            "end": 260,
            "pool": [
              "01",
              "05",
              "09",
              "24",
              "30",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 5,
              "currentBasisStart": 231,
              "currentBasisEnd": 255
            },
            "hits": [
              "39"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 261,
            "end": 265,
            "pool": [
              "01",
              "05",
              "08",
              "09",
              "24",
              "30",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 6,
              "currentBasisStart": 231,
              "currentBasisEnd": 260
            },
            "hits": [
              "01",
              "30"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 266,
            "end": 270,
            "pool": [
              "01",
              "05",
              "08",
              "09",
              "24",
              "30",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 7,
              "currentBasisStart": 231,
              "currentBasisEnd": 265
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 271,
            "end": 275,
            "pool": [
              "01",
              "05",
              "08",
              "11",
              "24",
              "30",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 8,
              "currentBasisStart": 231,
              "currentBasisEnd": 270
            },
            "hits": [
              "30"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 276,
            "end": 280,
            "pool": [
              "01",
              "05",
              "08",
              "11",
              "24",
              "30",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 9,
              "currentBasisStart": 231,
              "currentBasisEnd": 275
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 281,
            "end": 285,
            "pool": [
              "01",
              "05",
              "08",
              "09",
              "24",
              "30",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 10,
              "currentBasisStart": 231,
              "currentBasisEnd": 280
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 286,
            "end": 290,
            "pool": [
              "01",
              "05",
              "08",
              "13",
              "24",
              "30",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 11,
              "currentBasisStart": 231,
              "currentBasisEnd": 285
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 291,
            "end": 295,
            "pool": [
              "03",
              "05",
              "07",
              "08",
              "11",
              "13",
              "30",
              "39"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 12,
              "currentBasisStart": 231,
              "currentBasisEnd": 290
            },
            "hits": [
              "30"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 296,
            "end": 300,
            "pool": [
              "03",
              "05",
              "07",
              "08",
              "11",
              "13",
              "30",
              "39"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 13,
              "currentBasisStart": 231,
              "currentBasisEnd": 295
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 301,
            "end": 305,
            "pool": [
              "03",
              "05",
              "07",
              "08",
              "11",
              "30",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 14,
              "currentBasisStart": 231,
              "currentBasisEnd": 300
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 306,
            "end": 310,
            "pool": [
              "01",
              "05",
              "09",
              "11",
              "24",
              "30",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 15,
              "currentBasisStart": 231,
              "currentBasisEnd": 305
            },
            "hits": [
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 311,
            "end": 315,
            "pool": [
              "01",
              "05",
              "09",
              "24",
              "30",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 16,
              "currentBasisStart": 231,
              "currentBasisEnd": 310
            },
            "hits": [
              "46"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 316,
            "end": 320,
            "pool": [
              "01",
              "05",
              "09",
              "24",
              "30",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 17,
              "currentBasisStart": 231,
              "currentBasisEnd": 315
            },
            "hits": [
              "05",
              "41"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 321,
            "end": 325,
            "pool": [
              "01",
              "05",
              "09",
              "24",
              "30",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 18,
              "currentBasisStart": 231,
              "currentBasisEnd": 320
            },
            "hits": [
              "01",
              "39"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 326,
            "end": 330,
            "pool": [
              "01",
              "03",
              "05",
              "09",
              "24",
              "39",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 19,
              "currentBasisStart": 231,
              "currentBasisEnd": 325
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 331,
            "end": 335,
            "pool": [
              "01",
              "03",
              "05",
              "11",
              "24",
              "39",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 20,
              "currentBasisStart": 231,
              "currentBasisEnd": 330
            },
            "hits": [
              "46"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 336,
            "end": 340,
            "pool": [
              "01",
              "04",
              "05",
              "11",
              "24",
              "39",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 21,
              "currentBasisStart": 231,
              "currentBasisEnd": 335
            },
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 341,
            "end": 345,
            "pool": [
              "01",
              "04",
              "05",
              "11",
              "24",
              "39",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 22,
              "currentBasisStart": 231,
              "currentBasisEnd": 340
            },
            "hits": [
              "46"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 346,
            "end": 350,
            "pool": [
              "01",
              "03",
              "05",
              "09",
              "24",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 23,
              "currentBasisStart": 231,
              "currentBasisEnd": 345
            },
            "hits": [
              "01",
              "41"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 351,
            "end": 355,
            "pool": [
              "01",
              "04",
              "05",
              "11",
              "24",
              "39",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 24,
              "currentBasisStart": 231,
              "currentBasisEnd": 350
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 356,
            "end": 360,
            "pool": [
              "01",
              "04",
              "05",
              "11",
              "24",
              "39",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 25,
              "currentBasisStart": 231,
              "currentBasisEnd": 355
            },
            "hits": [
              "46"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 361,
            "end": 365,
            "pool": [
              "01",
              "04",
              "05",
              "11",
              "13",
              "24",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 26,
              "currentBasisStart": 231,
              "currentBasisEnd": 360
            },
            "hits": [
              "01",
              "04"
            ],
            "covered": true
          }
        ]
      },
      "currentWindow": {
        "start": 366,
        "end": 370,
        "count": 1,
        "expected": 5,
        "basisStart": null,
        "basisEnd": null,
        "basisWindowCount": 0,
        "pool": [
          "04",
          "05",
          "16",
          "20",
          "24",
          "27",
          "40",
          "46"
        ],
        "crossYearPool": {
          "phase": {
            "start": 1,
            "end": 115
          },
          "pool": [
            "05",
            "06",
            "08",
            "09",
            "16",
            "40",
            "46",
            "49"
          ],
          "basis": {
            "historyYearCount": 3,
            "currentWindowCount": 73,
            "currentBasisStart": 1,
            "currentBasisEnd": 365
          }
        },
        "recommendedPool": [
          "04",
          "05",
          "16",
          "20",
          "24",
          "27",
          "40",
          "46"
        ],
        "recommendationMode": "same-year-stage",
        "comparePools": {
          "sameYearOnly": [
            "04",
            "20",
            "24",
            "27"
          ],
          "crossYearOnly": [
            "06",
            "08",
            "09",
            "49"
          ],
          "intersection": [
            "05",
            "16",
            "40",
            "46"
          ]
        },
        "tracking": {
          "status": "watch-current-window",
          "rule": "fixed-8-same-year-stage",
          "noChangeBeforeWindowEnd": true,
          "recalcWhen": "completed-window-miss",
          "stageDecayWhen": "two-completed-window-misses",
          "completedMissStreak": 0
        },
        "hits": [],
        "covered": false,
        "remainingDraws": 4,
        "nextAction": "watch-current-window",
        "switchSignal": "active-window-not-covered-yet"
      }
    },
    {
      "source": "am",
      "year": "2024",
      "mode": "rolling-contiguous",
      "poolSize": 8,
      "pool": [
        "17",
        "20",
        "21",
        "24",
        "27",
        "40",
        "44",
        "46"
      ],
      "totalWindows": 362,
      "coveredWindows": 297,
      "missCount": 65,
      "hitRate": 82.04,
      "fullCovered": false,
      "missWindows": [
        {
          "start": 1,
          "end": 5,
          "nums": [
            "06",
            "10",
            "16",
            "31",
            "32"
          ]
        },
        {
          "start": 7,
          "end": 11,
          "nums": [
            "11",
            "13",
            "28",
            "36",
            "47"
          ]
        },
        {
          "start": 8,
          "end": 12,
          "nums": [
            "11",
            "13",
            "28",
            "33",
            "47"
          ]
        },
        {
          "start": 9,
          "end": 13,
          "nums": [
            "11",
            "12",
            "13",
            "33",
            "47"
          ]
        },
        {
          "start": 10,
          "end": 14,
          "nums": [
            "11",
            "12",
            "33",
            "37",
            "47"
          ]
        },
        {
          "start": 24,
          "end": 28,
          "nums": [
            "01",
            "09",
            "28",
            "30",
            "32"
          ]
        },
        {
          "start": 25,
          "end": 29,
          "nums": [
            "09",
            "16",
            "28",
            "30",
            "32"
          ]
        },
        {
          "start": 26,
          "end": 30,
          "nums": [
            "03",
            "09",
            "16",
            "28",
            "30"
          ]
        },
        {
          "start": 27,
          "end": 31,
          "nums": [
            "03",
            "07",
            "09",
            "16",
            "28"
          ]
        },
        {
          "start": 41,
          "end": 45,
          "nums": [
            "02",
            "15",
            "28",
            "41",
            "42"
          ]
        },
        {
          "start": 42,
          "end": 46,
          "nums": [
            "02",
            "15",
            "28",
            "42"
          ]
        },
        {
          "start": 43,
          "end": 47,
          "nums": [
            "02",
            "09",
            "28",
            "42"
          ]
        },
        {
          "start": 44,
          "end": 48,
          "nums": [
            "02",
            "09",
            "28",
            "30"
          ]
        },
        {
          "start": 45,
          "end": 49,
          "nums": [
            "02",
            "09",
            "28",
            "30",
            "35"
          ]
        },
        {
          "start": 46,
          "end": 50,
          "nums": [
            "02",
            "09",
            "30",
            "35",
            "39"
          ]
        },
        {
          "start": 47,
          "end": 51,
          "nums": [
            "09",
            "12",
            "30",
            "35",
            "39"
          ]
        },
        {
          "start": 48,
          "end": 52,
          "nums": [
            "09",
            "12",
            "30",
            "35",
            "39"
          ]
        },
        {
          "start": 49,
          "end": 53,
          "nums": [
            "09",
            "12",
            "25",
            "35",
            "39"
          ]
        },
        {
          "start": 50,
          "end": 54,
          "nums": [
            "09",
            "12",
            "25",
            "39"
          ]
        },
        {
          "start": 51,
          "end": 55,
          "nums": [
            "09",
            "12",
            "25",
            "31"
          ]
        },
        {
          "start": 52,
          "end": 56,
          "nums": [
            "09",
            "23",
            "25",
            "31"
          ]
        },
        {
          "start": 69,
          "end": 73,
          "nums": [
            "03",
            "06",
            "08",
            "19",
            "34"
          ]
        },
        {
          "start": 70,
          "end": 74,
          "nums": [
            "03",
            "06",
            "16",
            "19",
            "34"
          ]
        },
        {
          "start": 71,
          "end": 75,
          "nums": [
            "03",
            "16",
            "19",
            "34"
          ]
        },
        {
          "start": 80,
          "end": 84,
          "nums": [
            "05",
            "13",
            "22",
            "38"
          ]
        },
        {
          "start": 81,
          "end": 85,
          "nums": [
            "05",
            "13",
            "22",
            "35"
          ]
        },
        {
          "start": 82,
          "end": 86,
          "nums": [
            "05",
            "11",
            "22",
            "35"
          ]
        },
        {
          "start": 83,
          "end": 87,
          "nums": [
            "05",
            "06",
            "11",
            "22",
            "35"
          ]
        },
        {
          "start": 84,
          "end": 88,
          "nums": [
            "05",
            "06",
            "11",
            "35",
            "37"
          ]
        },
        {
          "start": 85,
          "end": 89,
          "nums": [
            "06",
            "11",
            "13",
            "35",
            "37"
          ]
        },
        {
          "start": 86,
          "end": 90,
          "nums": [
            "06",
            "11",
            "13",
            "37",
            "45"
          ]
        },
        {
          "start": 87,
          "end": 91,
          "nums": [
            "06",
            "13",
            "34",
            "37",
            "45"
          ]
        },
        {
          "start": 93,
          "end": 97,
          "nums": [
            "05",
            "10",
            "33",
            "41",
            "48"
          ]
        },
        {
          "start": 102,
          "end": 106,
          "nums": [
            "05",
            "16",
            "19",
            "35",
            "49"
          ]
        },
        {
          "start": 124,
          "end": 128,
          "nums": [
            "02",
            "07",
            "12",
            "22",
            "48"
          ]
        },
        {
          "start": 125,
          "end": 129,
          "nums": [
            "02",
            "07",
            "12",
            "48",
            "49"
          ]
        },
        {
          "start": 137,
          "end": 141,
          "nums": [
            "14",
            "16",
            "35",
            "43"
          ]
        },
        {
          "start": 143,
          "end": 147,
          "nums": [
            "02",
            "12",
            "16",
            "43"
          ]
        },
        {
          "start": 165,
          "end": 169,
          "nums": [
            "03",
            "14",
            "32",
            "45"
          ]
        },
        {
          "start": 166,
          "end": 170,
          "nums": [
            "10",
            "14",
            "32",
            "45"
          ]
        },
        {
          "start": 167,
          "end": 171,
          "nums": [
            "10",
            "14",
            "16",
            "45"
          ]
        },
        {
          "start": 168,
          "end": 172,
          "nums": [
            "10",
            "14",
            "16",
            "32",
            "45"
          ]
        },
        {
          "start": 169,
          "end": 173,
          "nums": [
            "10",
            "16",
            "32",
            "45",
            "49"
          ]
        },
        {
          "start": 170,
          "end": 174,
          "nums": [
            "10",
            "16",
            "32",
            "48",
            "49"
          ]
        },
        {
          "start": 183,
          "end": 187,
          "nums": [
            "25",
            "29",
            "39",
            "42"
          ]
        },
        {
          "start": 189,
          "end": 193,
          "nums": [
            "04",
            "31",
            "39",
            "41",
            "43"
          ]
        },
        {
          "start": 190,
          "end": 194,
          "nums": [
            "04",
            "05",
            "31",
            "39",
            "41"
          ]
        },
        {
          "start": 196,
          "end": 200,
          "nums": [
            "10",
            "15",
            "16",
            "39",
            "43"
          ]
        },
        {
          "start": 197,
          "end": 201,
          "nums": [
            "10",
            "15",
            "16",
            "25",
            "43"
          ]
        },
        {
          "start": 198,
          "end": 202,
          "nums": [
            "15",
            "16",
            "25",
            "43"
          ]
        },
        {
          "start": 199,
          "end": 203,
          "nums": [
            "15",
            "25",
            "43",
            "45"
          ]
        },
        {
          "start": 200,
          "end": 204,
          "nums": [
            "05",
            "25",
            "43",
            "45"
          ]
        },
        {
          "start": 206,
          "end": 210,
          "nums": [
            "04",
            "14",
            "18",
            "19",
            "33"
          ]
        },
        {
          "start": 221,
          "end": 225,
          "nums": [
            "01",
            "05",
            "19",
            "22",
            "30"
          ]
        },
        {
          "start": 222,
          "end": 226,
          "nums": [
            "05",
            "19",
            "22",
            "30",
            "34"
          ]
        },
        {
          "start": 272,
          "end": 276,
          "nums": [
            "29",
            "30",
            "41",
            "49"
          ]
        },
        {
          "start": 273,
          "end": 277,
          "nums": [
            "26",
            "29",
            "41",
            "49"
          ]
        },
        {
          "start": 274,
          "end": 278,
          "nums": [
            "07",
            "26",
            "29",
            "41",
            "49"
          ]
        },
        {
          "start": 305,
          "end": 309,
          "nums": [
            "03",
            "08",
            "09",
            "22",
            "32"
          ]
        },
        {
          "start": 306,
          "end": 310,
          "nums": [
            "03",
            "04",
            "08",
            "09",
            "22"
          ]
        },
        {
          "start": 323,
          "end": 327,
          "nums": [
            "01",
            "19",
            "28",
            "39",
            "41"
          ]
        },
        {
          "start": 329,
          "end": 333,
          "nums": [
            "04",
            "06",
            "11",
            "14",
            "32"
          ]
        },
        {
          "start": 339,
          "end": 343,
          "nums": [
            "18",
            "38",
            "45",
            "47",
            "49"
          ]
        },
        {
          "start": 340,
          "end": 344,
          "nums": [
            "02",
            "18",
            "45",
            "47",
            "49"
          ]
        },
        {
          "start": 362,
          "end": 366,
          "nums": [
            "01",
            "02",
            "04",
            "06",
            "30"
          ]
        }
      ],
      "phasePlan": null,
      "presetThreePhasePlan": null,
      "walkForwardPlan": null,
      "crossYearWalkForwardPlan": null,
      "currentWindow": null
    },
    {
      "source": "am",
      "year": "2025",
      "mode": "fixed-block",
      "poolSize": 8,
      "pool": [
        "14",
        "16",
        "18",
        "23",
        "24",
        "38",
        "40",
        "44"
      ],
      "totalWindows": 73,
      "coveredWindows": 65,
      "missCount": 8,
      "hitRate": 89.04,
      "fullCovered": false,
      "missWindows": [
        {
          "start": 21,
          "end": 25,
          "nums": [
            "06",
            "25",
            "30",
            "33",
            "43"
          ]
        },
        {
          "start": 41,
          "end": 45,
          "nums": [
            "07",
            "28",
            "30",
            "37",
            "42"
          ]
        },
        {
          "start": 96,
          "end": 100,
          "nums": [
            "03",
            "20",
            "31",
            "34",
            "42"
          ]
        },
        {
          "start": 236,
          "end": 240,
          "nums": [
            "02",
            "04",
            "11",
            "39",
            "46"
          ]
        },
        {
          "start": 246,
          "end": 250,
          "nums": [
            "02",
            "06",
            "12",
            "25"
          ]
        },
        {
          "start": 266,
          "end": 270,
          "nums": [
            "10",
            "29",
            "31",
            "35",
            "41"
          ]
        },
        {
          "start": 301,
          "end": 305,
          "nums": [
            "05",
            "15",
            "22",
            "42",
            "48"
          ]
        },
        {
          "start": 326,
          "end": 330,
          "nums": [
            "03",
            "17",
            "19",
            "36",
            "37"
          ]
        }
      ],
      "phasePlan": {
        "phaseCount": 3,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 135,
            "windowCount": 27,
            "pool": [
              "01",
              "03",
              "10",
              "13",
              "20",
              "23",
              "30",
              "43"
            ],
            "coveredWindows": 27
          },
          {
            "start": 136,
            "end": 230,
            "windowCount": 19,
            "pool": [
              "02",
              "05",
              "09",
              "10",
              "16",
              "18",
              "24",
              "30"
            ],
            "coveredWindows": 19
          },
          {
            "start": 231,
            "end": 365,
            "windowCount": 27,
            "pool": [
              "03",
              "04",
              "06",
              "08",
              "10",
              "24",
              "42",
              "44"
            ],
            "coveredWindows": 27
          }
        ]
      },
      "presetThreePhasePlan": {
        "phaseCount": 3,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 115,
            "windowCount": 23,
            "pool": [
              "03",
              "10",
              "20",
              "30",
              "38",
              "39",
              "40",
              "43"
            ],
            "coveredWindows": 23,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 116,
            "end": 230,
            "windowCount": 23,
            "pool": [
              "02",
              "08",
              "09",
              "10",
              "15",
              "23",
              "24",
              "47"
            ],
            "coveredWindows": 23,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 231,
            "end": 365,
            "windowCount": 27,
            "pool": [
              "03",
              "04",
              "06",
              "16",
              "24",
              "41",
              "42",
              "44"
            ],
            "coveredWindows": 27,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          }
        ]
      },
      "walkForwardPlan": {
        "totalWindows": 70,
        "coveredWindows": 30,
        "missCount": 40,
        "hitRate": 42.86,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "basisStart": 1,
            "basisEnd": 5,
            "basisWindowCount": 1,
            "pool": [
              "07"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "basisStart": 1,
            "basisEnd": 10,
            "basisWindowCount": 2,
            "pool": [
              "24"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "basisStart": 1,
            "basisEnd": 15,
            "basisWindowCount": 3,
            "pool": [
              "01",
              "24"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "basisStart": 1,
            "basisEnd": 20,
            "basisWindowCount": 4,
            "pool": [
              "22",
              "33"
            ],
            "hits": [
              "33"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "basisStart": 1,
            "basisEnd": 25,
            "basisWindowCount": 5,
            "pool": [
              "22",
              "33"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 31,
            "end": 35,
            "basisStart": 1,
            "basisEnd": 30,
            "basisWindowCount": 6,
            "pool": [
              "13",
              "22",
              "33"
            ],
            "hits": [
              "22"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 36,
            "end": 40,
            "basisStart": 1,
            "basisEnd": 35,
            "basisWindowCount": 7,
            "pool": [
              "13",
              "22",
              "33"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 41,
            "end": 45,
            "basisStart": 1,
            "basisEnd": 40,
            "basisWindowCount": 8,
            "pool": [
              "22",
              "25",
              "33"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 46,
            "end": 50,
            "basisStart": 1,
            "basisEnd": 45,
            "basisWindowCount": 9,
            "pool": [
              "07",
              "22",
              "25",
              "33"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 51,
            "end": 55,
            "basisStart": 1,
            "basisEnd": 50,
            "basisWindowCount": 10,
            "pool": [
              "07",
              "21",
              "40",
              "43"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 56,
            "end": 60,
            "basisStart": 1,
            "basisEnd": 55,
            "basisWindowCount": 11,
            "pool": [
              "05",
              "07",
              "22",
              "25",
              "33"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 61,
            "end": 65,
            "basisStart": 1,
            "basisEnd": 60,
            "basisWindowCount": 12,
            "pool": [
              "22",
              "25",
              "42",
              "43"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 66,
            "end": 70,
            "basisStart": 1,
            "basisEnd": 65,
            "basisWindowCount": 13,
            "pool": [
              "10",
              "22",
              "25",
              "42",
              "43"
            ],
            "hits": [
              "43"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 71,
            "end": 75,
            "basisStart": 1,
            "basisEnd": 70,
            "basisWindowCount": 14,
            "pool": [
              "10",
              "22",
              "25",
              "42",
              "43"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 76,
            "end": 80,
            "basisStart": 1,
            "basisEnd": 75,
            "basisWindowCount": 15,
            "pool": [
              "07",
              "10",
              "11",
              "21",
              "40",
              "43"
            ],
            "hits": [
              "10"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 81,
            "end": 85,
            "basisStart": 1,
            "basisEnd": 80,
            "basisWindowCount": 16,
            "pool": [
              "07",
              "10",
              "11",
              "21",
              "40",
              "43"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 86,
            "end": 90,
            "basisStart": 1,
            "basisEnd": 85,
            "basisWindowCount": 17,
            "pool": [
              "07",
              "10",
              "20",
              "21",
              "40",
              "43"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 91,
            "end": 95,
            "basisStart": 1,
            "basisEnd": 90,
            "basisWindowCount": 18,
            "pool": [
              "22",
              "25",
              "35",
              "42",
              "43"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 96,
            "end": 100,
            "basisStart": 1,
            "basisEnd": 95,
            "basisWindowCount": 19,
            "pool": [
              "10",
              "20",
              "21",
              "30",
              "40",
              "43"
            ],
            "hits": [
              "20"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 101,
            "end": 105,
            "basisStart": 1,
            "basisEnd": 100,
            "basisWindowCount": 20,
            "pool": [
              "10",
              "20",
              "21",
              "30",
              "40",
              "43"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 106,
            "end": 110,
            "basisStart": 1,
            "basisEnd": 105,
            "basisWindowCount": 21,
            "pool": [
              "01",
              "10",
              "20",
              "21",
              "30",
              "40",
              "43"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 111,
            "end": 115,
            "basisStart": 1,
            "basisEnd": 110,
            "basisWindowCount": 22,
            "pool": [
              "01",
              "03",
              "10",
              "13",
              "20",
              "21",
              "30",
              "43"
            ],
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 121,
            "end": 125,
            "basisStart": 116,
            "basisEnd": 120,
            "basisWindowCount": 1,
            "pool": [
              "23"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 126,
            "end": 130,
            "basisStart": 116,
            "basisEnd": 125,
            "basisWindowCount": 2,
            "pool": [
              "10",
              "23"
            ],
            "hits": [
              "23"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 131,
            "end": 135,
            "basisStart": 116,
            "basisEnd": 130,
            "basisWindowCount": 3,
            "pool": [
              "10",
              "23"
            ],
            "hits": [
              "10"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 136,
            "end": 140,
            "basisStart": 116,
            "basisEnd": 135,
            "basisWindowCount": 4,
            "pool": [
              "02",
              "10",
              "23"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 141,
            "end": 145,
            "basisStart": 116,
            "basisEnd": 140,
            "basisWindowCount": 5,
            "pool": [
              "02",
              "10",
              "36"
            ],
            "hits": [
              "10"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 146,
            "end": 150,
            "basisStart": 116,
            "basisEnd": 145,
            "basisWindowCount": 6,
            "pool": [
              "09",
              "10",
              "23"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 151,
            "end": 155,
            "basisStart": 116,
            "basisEnd": 150,
            "basisWindowCount": 7,
            "pool": [
              "02",
              "10",
              "36"
            ],
            "hits": [
              "10"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 156,
            "end": 160,
            "basisStart": 116,
            "basisEnd": 155,
            "basisWindowCount": 8,
            "pool": [
              "02",
              "10",
              "36"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 161,
            "end": 165,
            "basisStart": 116,
            "basisEnd": 160,
            "basisWindowCount": 9,
            "pool": [
              "10",
              "14",
              "23"
            ],
            "hits": [
              "23"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 166,
            "end": 170,
            "basisStart": 116,
            "basisEnd": 165,
            "basisWindowCount": 10,
            "pool": [
              "10",
              "14",
              "23"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 171,
            "end": 175,
            "basisStart": 116,
            "basisEnd": 170,
            "basisWindowCount": 11,
            "pool": [
              "10",
              "23",
              "41"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 176,
            "end": 180,
            "basisStart": 116,
            "basisEnd": 175,
            "basisWindowCount": 12,
            "pool": [
              "10",
              "23",
              "30",
              "41"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 181,
            "end": 185,
            "basisStart": 116,
            "basisEnd": 180,
            "basisWindowCount": 13,
            "pool": [
              "10",
              "23",
              "36",
              "41"
            ],
            "hits": [
              "23"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 186,
            "end": 190,
            "basisStart": 116,
            "basisEnd": 185,
            "basisWindowCount": 14,
            "pool": [
              "10",
              "23",
              "36",
              "41"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 191,
            "end": 195,
            "basisStart": 116,
            "basisEnd": 190,
            "basisWindowCount": 15,
            "pool": [
              "08",
              "10",
              "23",
              "36",
              "41"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 196,
            "end": 200,
            "basisStart": 116,
            "basisEnd": 195,
            "basisWindowCount": 16,
            "pool": [
              "10",
              "23",
              "36",
              "41",
              "45"
            ],
            "hits": [
              "10"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 201,
            "end": 205,
            "basisStart": 116,
            "basisEnd": 200,
            "basisWindowCount": 17,
            "pool": [
              "10",
              "23",
              "36",
              "41",
              "45"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 206,
            "end": 210,
            "basisStart": 116,
            "basisEnd": 205,
            "basisWindowCount": 18,
            "pool": [
              "04",
              "10",
              "23",
              "41",
              "45",
              "47"
            ],
            "hits": [
              "10"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 211,
            "end": 215,
            "basisStart": 116,
            "basisEnd": 210,
            "basisWindowCount": 19,
            "pool": [
              "10",
              "18",
              "23",
              "24",
              "36",
              "41"
            ],
            "hits": [
              "18"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 216,
            "end": 220,
            "basisStart": 116,
            "basisEnd": 215,
            "basisWindowCount": 20,
            "pool": [
              "10",
              "18",
              "23",
              "24",
              "36",
              "41"
            ],
            "hits": [
              "23"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 221,
            "end": 225,
            "basisStart": 116,
            "basisEnd": 220,
            "basisWindowCount": 21,
            "pool": [
              "10",
              "18",
              "23",
              "24",
              "36",
              "41"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 226,
            "end": 230,
            "basisStart": 116,
            "basisEnd": 225,
            "basisWindowCount": 22,
            "pool": [
              "02",
              "10",
              "16",
              "18",
              "23",
              "24",
              "36"
            ],
            "hits": [
              "02"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 236,
            "end": 240,
            "basisStart": 231,
            "basisEnd": 235,
            "basisWindowCount": 1,
            "pool": [
              "13"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 241,
            "end": 245,
            "basisStart": 231,
            "basisEnd": 240,
            "basisWindowCount": 2,
            "pool": [
              "02",
              "13"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 246,
            "end": 250,
            "basisStart": 231,
            "basisEnd": 245,
            "basisWindowCount": 3,
            "pool": [
              "02",
              "13",
              "24"
            ],
            "hits": [
              "02"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 251,
            "end": 255,
            "basisStart": 231,
            "basisEnd": 250,
            "basisWindowCount": 4,
            "pool": [
              "02",
              "13",
              "24"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 256,
            "end": 260,
            "basisStart": 231,
            "basisEnd": 255,
            "basisWindowCount": 5,
            "pool": [
              "02",
              "24",
              "42"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 261,
            "end": 265,
            "basisStart": 231,
            "basisEnd": 260,
            "basisWindowCount": 6,
            "pool": [
              "02",
              "17",
              "24",
              "38"
            ],
            "hits": [
              "38"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 266,
            "end": 270,
            "basisStart": 231,
            "basisEnd": 265,
            "basisWindowCount": 7,
            "pool": [
              "02",
              "17",
              "24",
              "38"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 271,
            "end": 275,
            "basisStart": 231,
            "basisEnd": 270,
            "basisWindowCount": 8,
            "pool": [
              "02",
              "24",
              "35",
              "38"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 276,
            "end": 280,
            "basisStart": 231,
            "basisEnd": 275,
            "basisWindowCount": 9,
            "pool": [
              "02",
              "35",
              "38",
              "44"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 281,
            "end": 285,
            "basisStart": 231,
            "basisEnd": 280,
            "basisWindowCount": 10,
            "pool": [
              "02",
              "09",
              "35",
              "38",
              "44"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 286,
            "end": 290,
            "basisStart": 231,
            "basisEnd": 285,
            "basisWindowCount": 11,
            "pool": [
              "02",
              "04",
              "09",
              "24",
              "35",
              "38"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 291,
            "end": 295,
            "basisStart": 231,
            "basisEnd": 290,
            "basisWindowCount": 12,
            "pool": [
              "02",
              "03",
              "41",
              "42",
              "44"
            ],
            "hits": [
              "02",
              "44"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 296,
            "end": 300,
            "basisStart": 231,
            "basisEnd": 295,
            "basisWindowCount": 13,
            "pool": [
              "02",
              "03",
              "41",
              "42",
              "44"
            ],
            "hits": [
              "44"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 301,
            "end": 305,
            "basisStart": 231,
            "basisEnd": 300,
            "basisWindowCount": 14,
            "pool": [
              "02",
              "03",
              "41",
              "42",
              "44"
            ],
            "hits": [
              "42"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 306,
            "end": 310,
            "basisStart": 231,
            "basisEnd": 305,
            "basisWindowCount": 15,
            "pool": [
              "02",
              "03",
              "41",
              "42",
              "44"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 311,
            "end": 315,
            "basisStart": 231,
            "basisEnd": 310,
            "basisWindowCount": 16,
            "pool": [
              "02",
              "03",
              "06",
              "41",
              "42",
              "44"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 316,
            "end": 320,
            "basisStart": 231,
            "basisEnd": 315,
            "basisWindowCount": 17,
            "pool": [
              "02",
              "06",
              "38",
              "41",
              "42",
              "44"
            ],
            "hits": [
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 321,
            "end": 325,
            "basisStart": 231,
            "basisEnd": 320,
            "basisWindowCount": 18,
            "pool": [
              "03",
              "04",
              "06",
              "41",
              "42",
              "44"
            ],
            "hits": [
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 326,
            "end": 330,
            "basisStart": 231,
            "basisEnd": 325,
            "basisWindowCount": 19,
            "pool": [
              "03",
              "04",
              "06",
              "41",
              "42",
              "44"
            ],
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 331,
            "end": 335,
            "basisStart": 231,
            "basisEnd": 330,
            "basisWindowCount": 20,
            "pool": [
              "03",
              "04",
              "06",
              "41",
              "42",
              "44"
            ],
            "hits": [
              "06",
              "44"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 336,
            "end": 340,
            "basisStart": 231,
            "basisEnd": 335,
            "basisWindowCount": 21,
            "pool": [
              "03",
              "04",
              "06",
              "41",
              "42",
              "44"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 341,
            "end": 345,
            "basisStart": 231,
            "basisEnd": 340,
            "basisWindowCount": 22,
            "pool": [
              "03",
              "04",
              "06",
              "08",
              "41",
              "42",
              "44"
            ],
            "hits": [
              "04",
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 346,
            "end": 350,
            "basisStart": 231,
            "basisEnd": 345,
            "basisWindowCount": 23,
            "pool": [
              "04",
              "06",
              "10",
              "17",
              "22",
              "42",
              "47"
            ],
            "hits": [
              "22"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 351,
            "end": 355,
            "basisStart": 231,
            "basisEnd": 350,
            "basisWindowCount": 24,
            "pool": [
              "03",
              "04",
              "06",
              "08",
              "10",
              "22",
              "42",
              "47"
            ],
            "hits": [
              "04",
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 356,
            "end": 360,
            "basisStart": 231,
            "basisEnd": 355,
            "basisWindowCount": 25,
            "pool": [
              "03",
              "04",
              "06",
              "08",
              "41",
              "42",
              "44"
            ],
            "hits": [
              "41"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 361,
            "end": 365,
            "basisStart": 231,
            "basisEnd": 360,
            "basisWindowCount": 26,
            "pool": [
              "03",
              "04",
              "06",
              "08",
              "41",
              "42",
              "44"
            ],
            "hits": [],
            "covered": false
          }
        ]
      },
      "crossYearWalkForwardPlan": {
        "totalWindows": 70,
        "coveredWindows": 46,
        "missCount": 24,
        "hitRate": 65.71,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12",
              "14"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 1,
              "currentBasisStart": 1,
              "currentBasisEnd": 5
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12",
              "14"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 2,
              "currentBasisStart": 1,
              "currentBasisEnd": 10
            },
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "pool": [
              "01",
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 3,
              "currentBasisStart": 1,
              "currentBasisEnd": 15
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12",
              "22"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 4,
              "currentBasisStart": 1,
              "currentBasisEnd": 20
            },
            "hits": [
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12",
              "22"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 5,
              "currentBasisStart": 1,
              "currentBasisEnd": 25
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 31,
            "end": 35,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12",
              "22"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 6,
              "currentBasisStart": 1,
              "currentBasisEnd": 30
            },
            "hits": [
              "22"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 36,
            "end": 40,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12",
              "22"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 7,
              "currentBasisStart": 1,
              "currentBasisEnd": 35
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 41,
            "end": 45,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12",
              "22"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 8,
              "currentBasisStart": 1,
              "currentBasisEnd": 40
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 46,
            "end": 50,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12",
              "22"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 9,
              "currentBasisStart": 1,
              "currentBasisEnd": 45
            },
            "hits": [
              "05",
              "12"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 51,
            "end": 55,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12",
              "14"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 10,
              "currentBasisStart": 1,
              "currentBasisEnd": 50
            },
            "hits": [
              "10",
              "11"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 56,
            "end": 60,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12",
              "22"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 11,
              "currentBasisStart": 1,
              "currentBasisEnd": 55
            },
            "hits": [
              "11"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 61,
            "end": 65,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12",
              "22"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 12,
              "currentBasisStart": 1,
              "currentBasisEnd": 60
            },
            "hits": [
              "10"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 66,
            "end": 70,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12",
              "22"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 13,
              "currentBasisStart": 1,
              "currentBasisEnd": 65
            },
            "hits": [
              "12"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 71,
            "end": 75,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12",
              "22"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 14,
              "currentBasisStart": 1,
              "currentBasisEnd": 70
            },
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 76,
            "end": 80,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12",
              "14"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 15,
              "currentBasisStart": 1,
              "currentBasisEnd": 75
            },
            "hits": [
              "10"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 81,
            "end": 85,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12",
              "14"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 16,
              "currentBasisStart": 1,
              "currentBasisEnd": 80
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 86,
            "end": 90,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12",
              "14"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 17,
              "currentBasisStart": 1,
              "currentBasisEnd": 85
            },
            "hits": [
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 91,
            "end": 95,
            "pool": [
              "03",
              "06",
              "08",
              "10",
              "11",
              "12",
              "22",
              "35"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 18,
              "currentBasisStart": 1,
              "currentBasisEnd": 90
            },
            "hits": [
              "10"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 96,
            "end": 100,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12",
              "14"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 19,
              "currentBasisStart": 1,
              "currentBasisEnd": 95
            },
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 101,
            "end": 105,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12",
              "14"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 20,
              "currentBasisStart": 1,
              "currentBasisEnd": 100
            },
            "hits": [
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 106,
            "end": 110,
            "pool": [
              "01",
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 21,
              "currentBasisStart": 1,
              "currentBasisEnd": 105
            },
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 111,
            "end": 115,
            "pool": [
              "01",
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 22,
              "currentBasisStart": 1,
              "currentBasisEnd": 110
            },
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 121,
            "end": 125,
            "pool": [
              "01",
              "03",
              "04",
              "05",
              "14",
              "21",
              "28",
              "39"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 1,
              "currentBasisStart": 116,
              "currentBasisEnd": 120
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 126,
            "end": 130,
            "pool": [
              "01",
              "03",
              "04",
              "10",
              "14",
              "21",
              "28",
              "39"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 2,
              "currentBasisStart": 116,
              "currentBasisEnd": 125
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 131,
            "end": 135,
            "pool": [
              "01",
              "03",
              "04",
              "10",
              "14",
              "21",
              "28",
              "39"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 3,
              "currentBasisStart": 116,
              "currentBasisEnd": 130
            },
            "hits": [
              "10",
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 136,
            "end": 140,
            "pool": [
              "01",
              "02",
              "04",
              "10",
              "14",
              "21",
              "28",
              "39"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 4,
              "currentBasisStart": 116,
              "currentBasisEnd": 135
            },
            "hits": [
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 141,
            "end": 145,
            "pool": [
              "01",
              "02",
              "04",
              "10",
              "14",
              "21",
              "36",
              "39"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 5,
              "currentBasisStart": 116,
              "currentBasisEnd": 140
            },
            "hits": [
              "10"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 146,
            "end": 150,
            "pool": [
              "01",
              "04",
              "09",
              "10",
              "14",
              "21",
              "28",
              "39"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 6,
              "currentBasisStart": 116,
              "currentBasisEnd": 145
            },
            "hits": [
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 151,
            "end": 155,
            "pool": [
              "01",
              "02",
              "04",
              "10",
              "14",
              "21",
              "36",
              "39"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 7,
              "currentBasisStart": 116,
              "currentBasisEnd": 150
            },
            "hits": [
              "10"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 156,
            "end": 160,
            "pool": [
              "01",
              "02",
              "04",
              "10",
              "14",
              "21",
              "36",
              "39"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 8,
              "currentBasisStart": 116,
              "currentBasisEnd": 155
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 161,
            "end": 165,
            "pool": [
              "01",
              "04",
              "05",
              "10",
              "14",
              "21",
              "28",
              "39"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 9,
              "currentBasisStart": 116,
              "currentBasisEnd": 160
            },
            "hits": [
              "01"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 166,
            "end": 170,
            "pool": [
              "01",
              "04",
              "05",
              "10",
              "14",
              "16",
              "21",
              "39"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 10,
              "currentBasisStart": 116,
              "currentBasisEnd": 165
            },
            "hits": [
              "16"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 171,
            "end": 175,
            "pool": [
              "01",
              "04",
              "05",
              "10",
              "14",
              "16",
              "21",
              "41"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 11,
              "currentBasisStart": 116,
              "currentBasisEnd": 170
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 176,
            "end": 180,
            "pool": [
              "01",
              "04",
              "10",
              "14",
              "16",
              "21",
              "39",
              "41"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 12,
              "currentBasisStart": 116,
              "currentBasisEnd": 175
            },
            "hits": [
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 181,
            "end": 185,
            "pool": [
              "01",
              "04",
              "10",
              "14",
              "21",
              "36",
              "39",
              "41"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 13,
              "currentBasisStart": 116,
              "currentBasisEnd": 180
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 186,
            "end": 190,
            "pool": [
              "04",
              "05",
              "10",
              "14",
              "21",
              "36",
              "39",
              "41"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 14,
              "currentBasisStart": 116,
              "currentBasisEnd": 185
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 191,
            "end": 195,
            "pool": [
              "04",
              "05",
              "08",
              "10",
              "14",
              "21",
              "36",
              "41"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 15,
              "currentBasisStart": 116,
              "currentBasisEnd": 190
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 196,
            "end": 200,
            "pool": [
              "04",
              "05",
              "10",
              "14",
              "21",
              "36",
              "39",
              "41"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 16,
              "currentBasisStart": 116,
              "currentBasisEnd": 195
            },
            "hits": [
              "10",
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 201,
            "end": 205,
            "pool": [
              "04",
              "05",
              "10",
              "14",
              "21",
              "36",
              "39",
              "41"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 17,
              "currentBasisStart": 116,
              "currentBasisEnd": 200
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 206,
            "end": 210,
            "pool": [
              "01",
              "04",
              "05",
              "10",
              "14",
              "21",
              "39",
              "41"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 18,
              "currentBasisStart": 116,
              "currentBasisEnd": 205
            },
            "hits": [
              "10"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 211,
            "end": 215,
            "pool": [
              "01",
              "04",
              "05",
              "10",
              "14",
              "21",
              "36",
              "41"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 19,
              "currentBasisStart": 116,
              "currentBasisEnd": 210
            },
            "hits": [
              "21"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 216,
            "end": 220,
            "pool": [
              "01",
              "04",
              "05",
              "10",
              "14",
              "21",
              "36",
              "41"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 20,
              "currentBasisStart": 116,
              "currentBasisEnd": 215
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 221,
            "end": 225,
            "pool": [
              "01",
              "04",
              "05",
              "10",
              "14",
              "21",
              "36",
              "41"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 21,
              "currentBasisStart": 116,
              "currentBasisEnd": 220
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 226,
            "end": 230,
            "pool": [
              "01",
              "02",
              "04",
              "10",
              "14",
              "16",
              "21",
              "36"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 22,
              "currentBasisStart": 116,
              "currentBasisEnd": 225
            },
            "hits": [
              "02"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 236,
            "end": 240,
            "pool": [
              "01",
              "05",
              "09",
              "13",
              "24",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 1,
              "currentBasisStart": 231,
              "currentBasisEnd": 235
            },
            "hits": [
              "39",
              "46"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 241,
            "end": 245,
            "pool": [
              "01",
              "05",
              "09",
              "13",
              "24",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 2,
              "currentBasisStart": 231,
              "currentBasisEnd": 240
            },
            "hits": [
              "24"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 246,
            "end": 250,
            "pool": [
              "01",
              "05",
              "09",
              "13",
              "24",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 3,
              "currentBasisStart": 231,
              "currentBasisEnd": 245
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 251,
            "end": 255,
            "pool": [
              "01",
              "05",
              "09",
              "13",
              "24",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 4,
              "currentBasisStart": 231,
              "currentBasisEnd": 250
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 256,
            "end": 260,
            "pool": [
              "01",
              "05",
              "09",
              "13",
              "24",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 5,
              "currentBasisStart": 231,
              "currentBasisEnd": 255
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 261,
            "end": 265,
            "pool": [
              "01",
              "05",
              "09",
              "13",
              "24",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 6,
              "currentBasisStart": 231,
              "currentBasisEnd": 260
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 266,
            "end": 270,
            "pool": [
              "01",
              "05",
              "09",
              "13",
              "24",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 7,
              "currentBasisStart": 231,
              "currentBasisEnd": 265
            },
            "hits": [
              "41"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 271,
            "end": 275,
            "pool": [
              "01",
              "05",
              "09",
              "13",
              "24",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 8,
              "currentBasisStart": 231,
              "currentBasisEnd": 270
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 276,
            "end": 280,
            "pool": [
              "01",
              "05",
              "09",
              "13",
              "39",
              "41",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 9,
              "currentBasisStart": 231,
              "currentBasisEnd": 275
            },
            "hits": [
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 281,
            "end": 285,
            "pool": [
              "01",
              "05",
              "09",
              "13",
              "39",
              "41",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 10,
              "currentBasisStart": 231,
              "currentBasisEnd": 280
            },
            "hits": [
              "41"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 286,
            "end": 290,
            "pool": [
              "01",
              "04",
              "05",
              "09",
              "24",
              "39",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 11,
              "currentBasisStart": 231,
              "currentBasisEnd": 285
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 291,
            "end": 295,
            "pool": [
              "01",
              "03",
              "05",
              "09",
              "39",
              "41",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 12,
              "currentBasisStart": 231,
              "currentBasisEnd": 290
            },
            "hits": [
              "05",
              "44"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 296,
            "end": 300,
            "pool": [
              "01",
              "03",
              "05",
              "09",
              "39",
              "41",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 13,
              "currentBasisStart": 231,
              "currentBasisEnd": 295
            },
            "hits": [
              "44"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 301,
            "end": 305,
            "pool": [
              "01",
              "03",
              "05",
              "09",
              "39",
              "41",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 14,
              "currentBasisStart": 231,
              "currentBasisEnd": 300
            },
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 306,
            "end": 310,
            "pool": [
              "01",
              "03",
              "05",
              "09",
              "39",
              "41",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 15,
              "currentBasisStart": 231,
              "currentBasisEnd": 305
            },
            "hits": [
              "39"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 311,
            "end": 315,
            "pool": [
              "01",
              "03",
              "05",
              "09",
              "39",
              "41",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 16,
              "currentBasisStart": 231,
              "currentBasisEnd": 310
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 316,
            "end": 320,
            "pool": [
              "01",
              "05",
              "09",
              "24",
              "39",
              "41",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 17,
              "currentBasisStart": 231,
              "currentBasisEnd": 315
            },
            "hits": [
              "24"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 321,
            "end": 325,
            "pool": [
              "03",
              "04",
              "05",
              "24",
              "39",
              "41",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 18,
              "currentBasisStart": 231,
              "currentBasisEnd": 320
            },
            "hits": [
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 326,
            "end": 330,
            "pool": [
              "03",
              "04",
              "05",
              "09",
              "39",
              "41",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 19,
              "currentBasisStart": 231,
              "currentBasisEnd": 325
            },
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 331,
            "end": 335,
            "pool": [
              "03",
              "04",
              "05",
              "09",
              "39",
              "41",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 20,
              "currentBasisStart": 231,
              "currentBasisEnd": 330
            },
            "hits": [
              "44",
              "46"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 336,
            "end": 340,
            "pool": [
              "03",
              "04",
              "05",
              "09",
              "39",
              "41",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 21,
              "currentBasisStart": 231,
              "currentBasisEnd": 335
            },
            "hits": [
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 341,
            "end": 345,
            "pool": [
              "03",
              "04",
              "05",
              "08",
              "09",
              "41",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 22,
              "currentBasisStart": 231,
              "currentBasisEnd": 340
            },
            "hits": [
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 346,
            "end": 350,
            "pool": [
              "01",
              "04",
              "05",
              "09",
              "10",
              "24",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 23,
              "currentBasisStart": 231,
              "currentBasisEnd": 345
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 351,
            "end": 355,
            "pool": [
              "03",
              "04",
              "05",
              "08",
              "09",
              "10",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 24,
              "currentBasisStart": 231,
              "currentBasisEnd": 350
            },
            "hits": [
              "04",
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 356,
            "end": 360,
            "pool": [
              "03",
              "04",
              "05",
              "08",
              "09",
              "41",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 25,
              "currentBasisStart": 231,
              "currentBasisEnd": 355
            },
            "hits": [
              "41"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 361,
            "end": 365,
            "pool": [
              "03",
              "04",
              "05",
              "08",
              "24",
              "41",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 26,
              "currentBasisStart": 231,
              "currentBasisEnd": 360
            },
            "hits": [
              "24"
            ],
            "covered": true
          }
        ]
      },
      "currentWindow": {
        "start": 366,
        "end": 370,
        "count": 0,
        "expected": 5,
        "basisStart": null,
        "basisEnd": null,
        "basisWindowCount": 0,
        "pool": [
          "14",
          "16",
          "18",
          "23",
          "24",
          "38",
          "40",
          "44"
        ],
        "crossYearPool": {
          "phase": {
            "start": 1,
            "end": 115
          },
          "pool": [
            "06",
            "09",
            "11",
            "14",
            "16",
            "23",
            "40",
            "49"
          ],
          "basis": {
            "historyYearCount": 4,
            "currentWindowCount": 73,
            "currentBasisStart": 1,
            "currentBasisEnd": 365
          }
        },
        "recommendedPool": [
          "14",
          "16",
          "18",
          "23",
          "24",
          "38",
          "40",
          "44"
        ],
        "recommendationMode": "same-year-stage",
        "comparePools": {
          "sameYearOnly": [
            "18",
            "24",
            "38",
            "44"
          ],
          "crossYearOnly": [
            "06",
            "09",
            "11",
            "49"
          ],
          "intersection": [
            "14",
            "16",
            "23",
            "40"
          ]
        },
        "tracking": {
          "status": "watch-current-window",
          "rule": "fixed-8-same-year-stage",
          "noChangeBeforeWindowEnd": true,
          "recalcWhen": "completed-window-miss",
          "stageDecayWhen": "two-completed-window-misses",
          "completedMissStreak": 0
        },
        "hits": [],
        "covered": false,
        "remainingDraws": 5,
        "nextAction": "watch-current-window",
        "switchSignal": "no-current-draws"
      }
    },
    {
      "source": "am",
      "year": "2025",
      "mode": "rolling-contiguous",
      "poolSize": 8,
      "pool": [
        "03",
        "10",
        "15",
        "16",
        "23",
        "24",
        "42",
        "44"
      ],
      "totalWindows": 361,
      "coveredWindows": 301,
      "missCount": 60,
      "hitRate": 83.38,
      "fullCovered": false,
      "missWindows": [
        {
          "start": 3,
          "end": 7,
          "nums": [
            "07",
            "12",
            "30",
            "33",
            "39"
          ]
        },
        {
          "start": 4,
          "end": 8,
          "nums": [
            "07",
            "12",
            "26",
            "33",
            "39"
          ]
        },
        {
          "start": 5,
          "end": 9,
          "nums": [
            "12",
            "26",
            "33",
            "39",
            "43"
          ]
        },
        {
          "start": 14,
          "end": 18,
          "nums": [
            "01",
            "22",
            "32",
            "40",
            "43"
          ]
        },
        {
          "start": 20,
          "end": 24,
          "nums": [
            "06",
            "25",
            "30",
            "33",
            "37"
          ]
        },
        {
          "start": 21,
          "end": 25,
          "nums": [
            "06",
            "25",
            "30",
            "33",
            "43"
          ]
        },
        {
          "start": 22,
          "end": 26,
          "nums": [
            "06",
            "13",
            "25",
            "33",
            "43"
          ]
        },
        {
          "start": 23,
          "end": 27,
          "nums": [
            "06",
            "13",
            "25",
            "33",
            "43"
          ]
        },
        {
          "start": 24,
          "end": 28,
          "nums": [
            "13",
            "25",
            "33",
            "40",
            "43"
          ]
        },
        {
          "start": 25,
          "end": 29,
          "nums": [
            "13",
            "25",
            "40",
            "43"
          ]
        },
        {
          "start": 26,
          "end": 30,
          "nums": [
            "13",
            "25",
            "40"
          ]
        },
        {
          "start": 27,
          "end": 31,
          "nums": [
            "13",
            "22",
            "25",
            "40"
          ]
        },
        {
          "start": 28,
          "end": 32,
          "nums": [
            "13",
            "22",
            "25",
            "39",
            "40"
          ]
        },
        {
          "start": 29,
          "end": 33,
          "nums": [
            "13",
            "22",
            "25",
            "39",
            "48"
          ]
        },
        {
          "start": 35,
          "end": 39,
          "nums": [
            "20",
            "21",
            "25",
            "29",
            "40"
          ]
        },
        {
          "start": 36,
          "end": 40,
          "nums": [
            "20",
            "25",
            "29",
            "40"
          ]
        },
        {
          "start": 37,
          "end": 41,
          "nums": [
            "20",
            "25",
            "28",
            "40"
          ]
        },
        {
          "start": 43,
          "end": 47,
          "nums": [
            "07",
            "12",
            "30",
            "37"
          ]
        },
        {
          "start": 44,
          "end": 48,
          "nums": [
            "07",
            "12",
            "18",
            "30"
          ]
        },
        {
          "start": 45,
          "end": 49,
          "nums": [
            "12",
            "18",
            "30",
            "43"
          ]
        },
        {
          "start": 46,
          "end": 50,
          "nums": [
            "05",
            "12",
            "18",
            "43"
          ]
        },
        {
          "start": 47,
          "end": 51,
          "nums": [
            "05",
            "12",
            "18",
            "43",
            "49"
          ]
        },
        {
          "start": 74,
          "end": 78,
          "nums": [
            "09",
            "22",
            "28",
            "35",
            "39"
          ]
        },
        {
          "start": 81,
          "end": 85,
          "nums": [
            "20",
            "28",
            "34",
            "35",
            "38"
          ]
        },
        {
          "start": 82,
          "end": 86,
          "nums": [
            "20",
            "28",
            "30",
            "34",
            "35"
          ]
        },
        {
          "start": 101,
          "end": 105,
          "nums": [
            "01",
            "06",
            "26",
            "32",
            "38"
          ]
        },
        {
          "start": 102,
          "end": 106,
          "nums": [
            "06",
            "18",
            "26",
            "32",
            "38"
          ]
        },
        {
          "start": 103,
          "end": 107,
          "nums": [
            "06",
            "18",
            "26",
            "32",
            "46"
          ]
        },
        {
          "start": 104,
          "end": 108,
          "nums": [
            "06",
            "18",
            "26",
            "27",
            "46"
          ]
        },
        {
          "start": 110,
          "end": 114,
          "nums": [
            "38",
            "45",
            "46",
            "47"
          ]
        },
        {
          "start": 125,
          "end": 129,
          "nums": [
            "02",
            "13",
            "40",
            "49"
          ]
        },
        {
          "start": 134,
          "end": 138,
          "nums": [
            "09",
            "14",
            "36",
            "37",
            "41"
          ]
        },
        {
          "start": 135,
          "end": 139,
          "nums": [
            "09",
            "14",
            "36",
            "37",
            "41"
          ]
        },
        {
          "start": 136,
          "end": 140,
          "nums": [
            "09",
            "11",
            "14",
            "36",
            "41"
          ]
        },
        {
          "start": 137,
          "end": 141,
          "nums": [
            "11",
            "13",
            "14",
            "36",
            "41"
          ]
        },
        {
          "start": 144,
          "end": 148,
          "nums": [
            "02",
            "14",
            "17",
            "25",
            "32"
          ]
        },
        {
          "start": 145,
          "end": 149,
          "nums": [
            "02",
            "14",
            "17",
            "32",
            "41"
          ]
        },
        {
          "start": 146,
          "end": 150,
          "nums": [
            "02",
            "14",
            "32",
            "40",
            "41"
          ]
        },
        {
          "start": 147,
          "end": 151,
          "nums": [
            "02",
            "32",
            "38",
            "40",
            "41"
          ]
        },
        {
          "start": 169,
          "end": 173,
          "nums": [
            "07",
            "33",
            "36",
            "38",
            "47"
          ]
        },
        {
          "start": 170,
          "end": 174,
          "nums": [
            "33",
            "36",
            "38",
            "39",
            "47"
          ]
        },
        {
          "start": 171,
          "end": 175,
          "nums": [
            "30",
            "36",
            "38",
            "39",
            "47"
          ]
        },
        {
          "start": 172,
          "end": 176,
          "nums": [
            "30",
            "36",
            "38",
            "39"
          ]
        },
        {
          "start": 173,
          "end": 177,
          "nums": [
            "04",
            "30",
            "36",
            "38",
            "39"
          ]
        },
        {
          "start": 174,
          "end": 178,
          "nums": [
            "04",
            "27",
            "30",
            "36",
            "39"
          ]
        },
        {
          "start": 183,
          "end": 187,
          "nums": [
            "05",
            "08",
            "28",
            "33",
            "45"
          ]
        },
        {
          "start": 194,
          "end": 198,
          "nums": [
            "14",
            "25",
            "29",
            "34",
            "43"
          ]
        },
        {
          "start": 200,
          "end": 204,
          "nums": [
            "18",
            "20",
            "30",
            "47"
          ]
        },
        {
          "start": 201,
          "end": 205,
          "nums": [
            "01",
            "18",
            "20",
            "30",
            "47"
          ]
        },
        {
          "start": 219,
          "end": 223,
          "nums": [
            "08",
            "09",
            "25",
            "43"
          ]
        },
        {
          "start": 236,
          "end": 240,
          "nums": [
            "02",
            "04",
            "11",
            "39",
            "46"
          ]
        },
        {
          "start": 237,
          "end": 241,
          "nums": [
            "02",
            "04",
            "11",
            "46",
            "47"
          ]
        },
        {
          "start": 238,
          "end": 242,
          "nums": [
            "04",
            "11",
            "34",
            "46",
            "47"
          ]
        },
        {
          "start": 239,
          "end": 243,
          "nums": [
            "04",
            "11",
            "34",
            "47",
            "49"
          ]
        },
        {
          "start": 246,
          "end": 250,
          "nums": [
            "02",
            "06",
            "12",
            "25"
          ]
        },
        {
          "start": 247,
          "end": 251,
          "nums": [
            "02",
            "12",
            "25",
            "35"
          ]
        },
        {
          "start": 269,
          "end": 273,
          "nums": [
            "04",
            "06",
            "31",
            "35",
            "36"
          ]
        },
        {
          "start": 292,
          "end": 296,
          "nums": [
            "02",
            "05",
            "18",
            "22",
            "47"
          ]
        },
        {
          "start": 329,
          "end": 333,
          "nums": [
            "06",
            "17",
            "26",
            "36"
          ]
        },
        {
          "start": 330,
          "end": 334,
          "nums": [
            "06",
            "26",
            "36",
            "46"
          ]
        }
      ],
      "phasePlan": null,
      "presetThreePhasePlan": null,
      "walkForwardPlan": null,
      "crossYearWalkForwardPlan": null,
      "currentWindow": null
    },
    {
      "source": "am",
      "year": "2026",
      "mode": "fixed-block",
      "poolSize": 8,
      "pool": [
        "01",
        "08",
        "10",
        "17",
        "24",
        "26",
        "30",
        "42"
      ],
      "totalWindows": 73,
      "coveredWindows": 62,
      "missCount": 11,
      "hitRate": 84.93,
      "fullCovered": false,
      "missWindows": [
        {
          "start": 6,
          "end": 10,
          "nums": [
            "04",
            "19",
            "21",
            "37"
          ]
        },
        {
          "start": 11,
          "end": 15,
          "nums": [
            "27",
            "28",
            "32",
            "41",
            "49"
          ]
        },
        {
          "start": 16,
          "end": 20,
          "nums": [
            "16",
            "38",
            "40",
            "47"
          ]
        },
        {
          "start": 76,
          "end": 80,
          "nums": [
            "02",
            "03",
            "29",
            "35",
            "46"
          ]
        },
        {
          "start": 126,
          "end": 130,
          "nums": [
            "29",
            "37",
            "41",
            "45",
            "49"
          ]
        },
        {
          "start": 141,
          "end": 145,
          "nums": [
            "05",
            "23",
            "33",
            "43",
            "44"
          ]
        },
        {
          "start": 151,
          "end": 155,
          "nums": [
            "07",
            "31",
            "41",
            "45"
          ]
        },
        {
          "start": 201,
          "end": 205,
          "nums": [
            "03",
            "05",
            "25",
            "32",
            "40"
          ]
        },
        {
          "start": 241,
          "end": 245,
          "nums": [
            "09",
            "18",
            "21",
            "46",
            "49"
          ]
        },
        {
          "start": 311,
          "end": 315,
          "nums": [
            "31",
            "34",
            "38",
            "43",
            "48"
          ]
        },
        {
          "start": 321,
          "end": 325,
          "nums": [
            "03",
            "07",
            "41",
            "43",
            "47"
          ]
        }
      ],
      "phasePlan": {
        "phaseCount": 3,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 170,
            "windowCount": 34,
            "pool": [
              "01",
              "02",
              "16",
              "24",
              "27",
              "31",
              "33",
              "37"
            ],
            "coveredWindows": 34
          },
          {
            "start": 171,
            "end": 295,
            "windowCount": 25,
            "pool": [
              "01",
              "03",
              "08",
              "09",
              "10",
              "17",
              "20",
              "44"
            ],
            "coveredWindows": 25
          },
          {
            "start": 296,
            "end": 365,
            "windowCount": 14,
            "pool": [
              "03",
              "06",
              "13",
              "17",
              "31",
              "42"
            ],
            "coveredWindows": 14
          }
        ]
      },
      "presetThreePhasePlan": {
        "phaseCount": 3,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 115,
            "windowCount": 23,
            "pool": [
              "01",
              "02",
              "16",
              "17",
              "24",
              "37",
              "48",
              "49"
            ],
            "coveredWindows": 23,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 116,
            "end": 230,
            "windowCount": 23,
            "pool": [
              "01",
              "08",
              "15",
              "23",
              "25",
              "37",
              "41",
              "48"
            ],
            "coveredWindows": 23,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 231,
            "end": 365,
            "windowCount": 27,
            "pool": [
              "02",
              "07",
              "13",
              "17",
              "21",
              "23",
              "38",
              "40"
            ],
            "coveredWindows": 27,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          }
        ]
      },
      "walkForwardPlan": {
        "totalWindows": 70,
        "coveredWindows": 30,
        "missCount": 40,
        "hitRate": 42.86,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "basisStart": 1,
            "basisEnd": 5,
            "basisWindowCount": 1,
            "pool": [
              "02"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "basisStart": 1,
            "basisEnd": 10,
            "basisWindowCount": 2,
            "pool": [
              "02",
              "04"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "basisStart": 1,
            "basisEnd": 15,
            "basisWindowCount": 3,
            "pool": [
              "02",
              "04",
              "27"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "basisStart": 1,
            "basisEnd": 20,
            "basisWindowCount": 4,
            "pool": [
              "02",
              "04",
              "16",
              "27"
            ],
            "hits": [
              "16"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "basisStart": 1,
            "basisEnd": 25,
            "basisWindowCount": 5,
            "pool": [
              "04",
              "09",
              "16",
              "27"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 31,
            "end": 35,
            "basisStart": 1,
            "basisEnd": 30,
            "basisWindowCount": 6,
            "pool": [
              "02",
              "04",
              "16",
              "27"
            ],
            "hits": [
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 36,
            "end": 40,
            "basisStart": 1,
            "basisEnd": 35,
            "basisWindowCount": 7,
            "pool": [
              "02",
              "04",
              "16",
              "27"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 41,
            "end": 45,
            "basisStart": 1,
            "basisEnd": 40,
            "basisWindowCount": 8,
            "pool": [
              "02",
              "04",
              "16",
              "24",
              "27"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 46,
            "end": 50,
            "basisStart": 1,
            "basisEnd": 45,
            "basisWindowCount": 9,
            "pool": [
              "02",
              "16",
              "19",
              "24",
              "27"
            ],
            "hits": [
              "24"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 51,
            "end": 55,
            "basisStart": 1,
            "basisEnd": 50,
            "basisWindowCount": 10,
            "pool": [
              "02",
              "16",
              "19",
              "24",
              "27"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 56,
            "end": 60,
            "basisStart": 1,
            "basisEnd": 55,
            "basisWindowCount": 11,
            "pool": [
              "09",
              "19",
              "24",
              "27",
              "38"
            ],
            "hits": [
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 61,
            "end": 65,
            "basisStart": 1,
            "basisEnd": 60,
            "basisWindowCount": 12,
            "pool": [
              "09",
              "19",
              "24",
              "27",
              "38"
            ],
            "hits": [
              "24"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 66,
            "end": 70,
            "basisStart": 1,
            "basisEnd": 65,
            "basisWindowCount": 13,
            "pool": [
              "09",
              "19",
              "24",
              "27",
              "38"
            ],
            "hits": [
              "24"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 71,
            "end": 75,
            "basisStart": 1,
            "basisEnd": 70,
            "basisWindowCount": 14,
            "pool": [
              "09",
              "19",
              "24",
              "27",
              "38"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 76,
            "end": 80,
            "basisStart": 1,
            "basisEnd": 75,
            "basisWindowCount": 15,
            "pool": [
              "10",
              "19",
              "24",
              "27",
              "38"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 81,
            "end": 85,
            "basisStart": 1,
            "basisEnd": 80,
            "basisWindowCount": 16,
            "pool": [
              "02",
              "10",
              "19",
              "24",
              "27",
              "38"
            ],
            "hits": [
              "19",
              "27"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 86,
            "end": 90,
            "basisStart": 1,
            "basisEnd": 85,
            "basisWindowCount": 17,
            "pool": [
              "02",
              "10",
              "19",
              "24",
              "27",
              "38"
            ],
            "hits": [
              "27"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 91,
            "end": 95,
            "basisStart": 1,
            "basisEnd": 90,
            "basisWindowCount": 18,
            "pool": [
              "02",
              "10",
              "19",
              "24",
              "27",
              "38"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 96,
            "end": 100,
            "basisStart": 1,
            "basisEnd": 95,
            "basisWindowCount": 19,
            "pool": [
              "10",
              "19",
              "24",
              "27",
              "35",
              "38"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 101,
            "end": 105,
            "basisStart": 1,
            "basisEnd": 100,
            "basisWindowCount": 20,
            "pool": [
              "02",
              "10",
              "17",
              "19",
              "24",
              "27",
              "38"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 106,
            "end": 110,
            "basisStart": 1,
            "basisEnd": 105,
            "basisWindowCount": 21,
            "pool": [
              "01",
              "02",
              "04",
              "10",
              "16",
              "17",
              "24",
              "27"
            ],
            "hits": [
              "16"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 111,
            "end": 115,
            "basisStart": 1,
            "basisEnd": 110,
            "basisWindowCount": 22,
            "pool": [
              "01",
              "09",
              "12",
              "16",
              "24",
              "27",
              "37",
              "46"
            ],
            "hits": [
              "01",
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 121,
            "end": 125,
            "basisStart": 116,
            "basisEnd": 120,
            "basisWindowCount": 1,
            "pool": [
              "06"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 126,
            "end": 130,
            "basisStart": 116,
            "basisEnd": 125,
            "basisWindowCount": 2,
            "pool": [
              "01",
              "06"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 131,
            "end": 135,
            "basisStart": 116,
            "basisEnd": 130,
            "basisWindowCount": 3,
            "pool": [
              "01",
              "06",
              "29"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 136,
            "end": 140,
            "basisStart": 116,
            "basisEnd": 135,
            "basisWindowCount": 4,
            "pool": [
              "01",
              "06",
              "37"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 141,
            "end": 145,
            "basisStart": 116,
            "basisEnd": 140,
            "basisWindowCount": 5,
            "pool": [
              "01",
              "16",
              "37"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 146,
            "end": 150,
            "basisStart": 116,
            "basisEnd": 145,
            "basisWindowCount": 6,
            "pool": [
              "16",
              "37",
              "44"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 151,
            "end": 155,
            "basisStart": 116,
            "basisEnd": 150,
            "basisWindowCount": 7,
            "pool": [
              "09",
              "16",
              "37",
              "44"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 156,
            "end": 160,
            "basisStart": 116,
            "basisEnd": 155,
            "basisWindowCount": 8,
            "pool": [
              "07",
              "09",
              "16",
              "29",
              "44"
            ],
            "hits": [
              "16"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 161,
            "end": 165,
            "basisStart": 116,
            "basisEnd": 160,
            "basisWindowCount": 9,
            "pool": [
              "07",
              "09",
              "16",
              "29",
              "44"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 166,
            "end": 170,
            "basisStart": 116,
            "basisEnd": 165,
            "basisWindowCount": 10,
            "pool": [
              "05",
              "09",
              "16",
              "31",
              "37"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 171,
            "end": 175,
            "basisStart": 116,
            "basisEnd": 170,
            "basisWindowCount": 11,
            "pool": [
              "03",
              "05",
              "09",
              "16",
              "31",
              "37"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 176,
            "end": 180,
            "basisStart": 116,
            "basisEnd": 175,
            "basisWindowCount": 12,
            "pool": [
              "03",
              "07",
              "09",
              "16",
              "37",
              "44"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 181,
            "end": 185,
            "basisStart": 116,
            "basisEnd": 180,
            "basisWindowCount": 13,
            "pool": [
              "07",
              "09",
              "15",
              "16",
              "37",
              "44"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 186,
            "end": 190,
            "basisStart": 116,
            "basisEnd": 185,
            "basisWindowCount": 14,
            "pool": [
              "03",
              "07",
              "09",
              "10",
              "16",
              "41",
              "44"
            ],
            "hits": [
              "16"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 191,
            "end": 195,
            "basisStart": 116,
            "basisEnd": 190,
            "basisWindowCount": 15,
            "pool": [
              "01",
              "05",
              "06",
              "07",
              "09",
              "10",
              "26",
              "37"
            ],
            "hits": [
              "09",
              "26"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 196,
            "end": 200,
            "basisStart": 116,
            "basisEnd": 195,
            "basisWindowCount": 16,
            "pool": [
              "01",
              "05",
              "06",
              "07",
              "09",
              "10",
              "26",
              "37"
            ],
            "hits": [
              "07"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 201,
            "end": 205,
            "basisStart": 116,
            "basisEnd": 200,
            "basisWindowCount": 17,
            "pool": [
              "01",
              "03",
              "05",
              "06",
              "07",
              "09",
              "10",
              "26"
            ],
            "hits": [
              "03",
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 206,
            "end": 210,
            "basisStart": 116,
            "basisEnd": 205,
            "basisWindowCount": 18,
            "pool": [
              "01",
              "03",
              "05",
              "06",
              "07",
              "09",
              "10",
              "26"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 211,
            "end": 215,
            "basisStart": 116,
            "basisEnd": 210,
            "basisWindowCount": 19,
            "pool": [
              "01",
              "03",
              "05",
              "07",
              "08",
              "09",
              "10",
              "26"
            ],
            "hits": [
              "01"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 216,
            "end": 220,
            "basisStart": 116,
            "basisEnd": 215,
            "basisWindowCount": 20,
            "pool": [
              "01",
              "03",
              "05",
              "07",
              "08",
              "09",
              "10",
              "26"
            ],
            "hits": [
              "26"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 221,
            "end": 225,
            "basisStart": 116,
            "basisEnd": 220,
            "basisWindowCount": 21,
            "pool": [
              "01",
              "03",
              "05",
              "07",
              "08",
              "09",
              "10",
              "26"
            ],
            "hits": [
              "01",
              "09",
              "26"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 226,
            "end": 230,
            "basisStart": 116,
            "basisEnd": 225,
            "basisWindowCount": 22,
            "pool": [
              "01",
              "03",
              "05",
              "07",
              "08",
              "09",
              "10",
              "26"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 236,
            "end": 240,
            "basisStart": 231,
            "basisEnd": 235,
            "basisWindowCount": 1,
            "pool": [
              "07"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 241,
            "end": 245,
            "basisStart": 231,
            "basisEnd": 240,
            "basisWindowCount": 2,
            "pool": [
              "05",
              "07"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 246,
            "end": 250,
            "basisStart": 231,
            "basisEnd": 245,
            "basisWindowCount": 3,
            "pool": [
              "05",
              "07",
              "09"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 251,
            "end": 255,
            "basisStart": 231,
            "basisEnd": 250,
            "basisWindowCount": 4,
            "pool": [
              "05",
              "09",
              "20"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 256,
            "end": 260,
            "basisStart": 231,
            "basisEnd": 255,
            "basisWindowCount": 5,
            "pool": [
              "02",
              "05",
              "09",
              "20"
            ],
            "hits": [
              "20"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 261,
            "end": 265,
            "basisStart": 231,
            "basisEnd": 260,
            "basisWindowCount": 6,
            "pool": [
              "02",
              "05",
              "09",
              "20"
            ],
            "hits": [
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 266,
            "end": 270,
            "basisStart": 231,
            "basisEnd": 265,
            "basisWindowCount": 7,
            "pool": [
              "02",
              "05",
              "09",
              "20"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 271,
            "end": 275,
            "basisStart": 231,
            "basisEnd": 270,
            "basisWindowCount": 8,
            "pool": [
              "05",
              "09",
              "20",
              "22"
            ],
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 276,
            "end": 280,
            "basisStart": 231,
            "basisEnd": 275,
            "basisWindowCount": 9,
            "pool": [
              "02",
              "05",
              "08",
              "09",
              "20"
            ],
            "hits": [
              "02"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 281,
            "end": 285,
            "basisStart": 231,
            "basisEnd": 280,
            "basisWindowCount": 10,
            "pool": [
              "02",
              "05",
              "08",
              "09",
              "20"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 286,
            "end": 290,
            "basisStart": 231,
            "basisEnd": 285,
            "basisWindowCount": 11,
            "pool": [
              "02",
              "05",
              "09",
              "19",
              "20"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 291,
            "end": 295,
            "basisStart": 231,
            "basisEnd": 290,
            "basisWindowCount": 12,
            "pool": [
              "02",
              "05",
              "08",
              "09",
              "10",
              "20"
            ],
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 296,
            "end": 300,
            "basisStart": 231,
            "basisEnd": 295,
            "basisWindowCount": 13,
            "pool": [
              "02",
              "05",
              "08",
              "09",
              "10",
              "20"
            ],
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 301,
            "end": 305,
            "basisStart": 231,
            "basisEnd": 300,
            "basisWindowCount": 14,
            "pool": [
              "02",
              "05",
              "08",
              "09",
              "10",
              "20"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 306,
            "end": 310,
            "basisStart": 231,
            "basisEnd": 305,
            "basisWindowCount": 15,
            "pool": [
              "02",
              "08",
              "09",
              "10",
              "17",
              "20"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 311,
            "end": 315,
            "basisStart": 231,
            "basisEnd": 310,
            "basisWindowCount": 16,
            "pool": [
              "02",
              "08",
              "09",
              "10",
              "13",
              "17",
              "20"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 316,
            "end": 320,
            "basisStart": 231,
            "basisEnd": 315,
            "basisWindowCount": 17,
            "pool": [
              "02",
              "08",
              "09",
              "10",
              "13",
              "17",
              "20",
              "31"
            ],
            "hits": [
              "20"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 321,
            "end": 325,
            "basisStart": 231,
            "basisEnd": 320,
            "basisWindowCount": 18,
            "pool": [
              "02",
              "05",
              "08",
              "10",
              "13",
              "20",
              "21",
              "31"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 326,
            "end": 330,
            "basisStart": 231,
            "basisEnd": 325,
            "basisWindowCount": 19,
            "pool": [
              "02",
              "05",
              "07",
              "08",
              "13",
              "21",
              "23",
              "31"
            ],
            "hits": [
              "23"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 331,
            "end": 335,
            "basisStart": 231,
            "basisEnd": 330,
            "basisWindowCount": 20,
            "pool": [
              "02",
              "05",
              "07",
              "08",
              "13",
              "21",
              "23",
              "31"
            ],
            "hits": [
              "13"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 336,
            "end": 340,
            "basisStart": 231,
            "basisEnd": 335,
            "basisWindowCount": 21,
            "pool": [
              "05",
              "07",
              "15",
              "21",
              "22",
              "23",
              "38"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 341,
            "end": 345,
            "basisStart": 231,
            "basisEnd": 340,
            "basisWindowCount": 22,
            "pool": [
              "02",
              "08",
              "09",
              "13",
              "17",
              "20",
              "23",
              "43"
            ],
            "hits": [
              "13"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 346,
            "end": 350,
            "basisStart": 231,
            "basisEnd": 345,
            "basisWindowCount": 23,
            "pool": [
              "02",
              "08",
              "09",
              "13",
              "17",
              "20",
              "23",
              "43"
            ],
            "hits": [
              "02",
              "17",
              "23"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 351,
            "end": 355,
            "basisStart": 231,
            "basisEnd": 350,
            "basisWindowCount": 24,
            "pool": [
              "02",
              "08",
              "09",
              "13",
              "17",
              "20",
              "23",
              "43"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 356,
            "end": 360,
            "basisStart": 231,
            "basisEnd": 355,
            "basisWindowCount": 25,
            "pool": [
              "02",
              "05",
              "08",
              "13",
              "20",
              "21",
              "23",
              "43"
            ],
            "hits": [
              "20"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 361,
            "end": 365,
            "basisStart": 231,
            "basisEnd": 360,
            "basisWindowCount": 26,
            "pool": [
              "02",
              "08",
              "13",
              "17",
              "20",
              "21",
              "23",
              "43"
            ],
            "hits": [],
            "covered": false
          }
        ]
      },
      "crossYearWalkForwardPlan": {
        "totalWindows": 70,
        "coveredWindows": 40,
        "missCount": 30,
        "hitRate": 57.14,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "pool": [
              "01",
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 1,
              "currentBasisStart": 1,
              "currentBasisEnd": 5
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 2,
              "currentBasisStart": 1,
              "currentBasisEnd": 10
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 3,
              "currentBasisStart": 1,
              "currentBasisEnd": 15
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 4,
              "currentBasisStart": 1,
              "currentBasisEnd": 20
            },
            "hits": [
              "10"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "08",
              "09",
              "10",
              "11"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 5,
              "currentBasisStart": 1,
              "currentBasisEnd": 25
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 31,
            "end": 35,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 6,
              "currentBasisStart": 1,
              "currentBasisEnd": 30
            },
            "hits": [
              "04",
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 36,
            "end": 40,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 7,
              "currentBasisStart": 1,
              "currentBasisEnd": 35
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 41,
            "end": 45,
            "pool": [
              "03",
              "04",
              "05",
              "06",
              "08",
              "10",
              "11",
              "12"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 8,
              "currentBasisStart": 1,
              "currentBasisEnd": 40
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 46,
            "end": 50,
            "pool": [
              "01",
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "19"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 9,
              "currentBasisStart": 1,
              "currentBasisEnd": 45
            },
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 51,
            "end": 55,
            "pool": [
              "01",
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "19"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 10,
              "currentBasisStart": 1,
              "currentBasisEnd": 50
            },
            "hits": [
              "01"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 56,
            "end": 60,
            "pool": [
              "01",
              "03",
              "06",
              "08",
              "09",
              "10",
              "11",
              "19"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 11,
              "currentBasisStart": 1,
              "currentBasisEnd": 55
            },
            "hits": [
              "09",
              "10"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 61,
            "end": 65,
            "pool": [
              "01",
              "03",
              "06",
              "08",
              "09",
              "10",
              "11",
              "19"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 12,
              "currentBasisStart": 1,
              "currentBasisEnd": 60
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 66,
            "end": 70,
            "pool": [
              "01",
              "03",
              "06",
              "08",
              "09",
              "10",
              "11",
              "19"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 13,
              "currentBasisStart": 1,
              "currentBasisEnd": 65
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 71,
            "end": 75,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "09",
              "10",
              "11",
              "19"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 14,
              "currentBasisStart": 1,
              "currentBasisEnd": 70
            },
            "hits": [
              "10"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 76,
            "end": 80,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "19",
              "24"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 15,
              "currentBasisStart": 1,
              "currentBasisEnd": 75
            },
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 81,
            "end": 85,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "19",
              "24"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 16,
              "currentBasisStart": 1,
              "currentBasisEnd": 80
            },
            "hits": [
              "05",
              "19"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 86,
            "end": 90,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "19",
              "24"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 17,
              "currentBasisStart": 1,
              "currentBasisEnd": 85
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 91,
            "end": 95,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "19",
              "24"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 18,
              "currentBasisStart": 1,
              "currentBasisEnd": 90
            },
            "hits": [
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 96,
            "end": 100,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "19",
              "35"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 19,
              "currentBasisStart": 1,
              "currentBasisEnd": 95
            },
            "hits": [
              "11"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 101,
            "end": 105,
            "pool": [
              "03",
              "05",
              "06",
              "08",
              "10",
              "11",
              "17",
              "19"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 20,
              "currentBasisStart": 1,
              "currentBasisEnd": 100
            },
            "hits": [
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 106,
            "end": 110,
            "pool": [
              "01",
              "03",
              "04",
              "06",
              "08",
              "10",
              "11",
              "17"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 21,
              "currentBasisStart": 1,
              "currentBasisEnd": 105
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 111,
            "end": 115,
            "pool": [
              "01",
              "03",
              "06",
              "08",
              "09",
              "10",
              "12",
              "46"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 22,
              "currentBasisStart": 1,
              "currentBasisEnd": 110
            },
            "hits": [
              "01",
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 121,
            "end": 125,
            "pool": [
              "01",
              "02",
              "04",
              "06",
              "08",
              "10",
              "14",
              "21"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 1,
              "currentBasisStart": 116,
              "currentBasisEnd": 120
            },
            "hits": [
              "01"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 126,
            "end": 130,
            "pool": [
              "01",
              "02",
              "04",
              "06",
              "08",
              "10",
              "14",
              "21"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 2,
              "currentBasisStart": 116,
              "currentBasisEnd": 125
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 131,
            "end": 135,
            "pool": [
              "01",
              "02",
              "04",
              "06",
              "08",
              "10",
              "14",
              "21"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 3,
              "currentBasisStart": 116,
              "currentBasisEnd": 130
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 136,
            "end": 140,
            "pool": [
              "01",
              "02",
              "04",
              "06",
              "08",
              "10",
              "14",
              "21"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 4,
              "currentBasisStart": 116,
              "currentBasisEnd": 135
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 141,
            "end": 145,
            "pool": [
              "01",
              "02",
              "04",
              "08",
              "10",
              "14",
              "16",
              "21"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 5,
              "currentBasisStart": 116,
              "currentBasisEnd": 140
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 146,
            "end": 150,
            "pool": [
              "01",
              "04",
              "08",
              "10",
              "14",
              "16",
              "21",
              "44"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 6,
              "currentBasisStart": 116,
              "currentBasisEnd": 145
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 151,
            "end": 155,
            "pool": [
              "01",
              "04",
              "08",
              "09",
              "14",
              "16",
              "21",
              "44"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 7,
              "currentBasisStart": 116,
              "currentBasisEnd": 150
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 156,
            "end": 160,
            "pool": [
              "01",
              "04",
              "07",
              "08",
              "09",
              "16",
              "21",
              "44"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 8,
              "currentBasisStart": 116,
              "currentBasisEnd": 155
            },
            "hits": [
              "01",
              "16"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 161,
            "end": 165,
            "pool": [
              "01",
              "04",
              "07",
              "08",
              "09",
              "16",
              "21",
              "44"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 9,
              "currentBasisStart": 116,
              "currentBasisEnd": 160
            },
            "hits": [
              "08",
              "21"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 166,
            "end": 170,
            "pool": [
              "01",
              "04",
              "05",
              "08",
              "09",
              "14",
              "16",
              "21"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 10,
              "currentBasisStart": 116,
              "currentBasisEnd": 165
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 171,
            "end": 175,
            "pool": [
              "01",
              "03",
              "04",
              "05",
              "08",
              "09",
              "16",
              "21"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 11,
              "currentBasisStart": 116,
              "currentBasisEnd": 170
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 176,
            "end": 180,
            "pool": [
              "01",
              "03",
              "04",
              "07",
              "08",
              "09",
              "16",
              "21"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 12,
              "currentBasisStart": 116,
              "currentBasisEnd": 175
            },
            "hits": [
              "21"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 181,
            "end": 185,
            "pool": [
              "01",
              "04",
              "07",
              "08",
              "09",
              "16",
              "21",
              "44"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 13,
              "currentBasisStart": 116,
              "currentBasisEnd": 180
            },
            "hits": [
              "01"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 186,
            "end": 190,
            "pool": [
              "01",
              "03",
              "04",
              "07",
              "08",
              "09",
              "10",
              "16"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 14,
              "currentBasisStart": 116,
              "currentBasisEnd": 185
            },
            "hits": [
              "01",
              "16"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 191,
            "end": 195,
            "pool": [
              "01",
              "04",
              "05",
              "07",
              "08",
              "09",
              "10",
              "21"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 15,
              "currentBasisStart": 116,
              "currentBasisEnd": 190
            },
            "hits": [
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 196,
            "end": 200,
            "pool": [
              "01",
              "04",
              "05",
              "07",
              "08",
              "09",
              "10",
              "21"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 16,
              "currentBasisStart": 116,
              "currentBasisEnd": 195
            },
            "hits": [
              "07",
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 201,
            "end": 205,
            "pool": [
              "01",
              "03",
              "04",
              "05",
              "07",
              "08",
              "09",
              "10"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 17,
              "currentBasisStart": 116,
              "currentBasisEnd": 200
            },
            "hits": [
              "03",
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 206,
            "end": 210,
            "pool": [
              "01",
              "03",
              "04",
              "05",
              "07",
              "08",
              "09",
              "10"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 18,
              "currentBasisStart": 116,
              "currentBasisEnd": 205
            },
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 211,
            "end": 215,
            "pool": [
              "01",
              "03",
              "04",
              "05",
              "07",
              "08",
              "09",
              "10"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 19,
              "currentBasisStart": 116,
              "currentBasisEnd": 210
            },
            "hits": [
              "01",
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 216,
            "end": 220,
            "pool": [
              "01",
              "03",
              "04",
              "05",
              "07",
              "08",
              "09",
              "10"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 20,
              "currentBasisStart": 116,
              "currentBasisEnd": 215
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 221,
            "end": 225,
            "pool": [
              "01",
              "03",
              "04",
              "05",
              "07",
              "08",
              "09",
              "10"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 21,
              "currentBasisStart": 116,
              "currentBasisEnd": 220
            },
            "hits": [
              "01",
              "09"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 226,
            "end": 230,
            "pool": [
              "01",
              "03",
              "04",
              "05",
              "07",
              "08",
              "09",
              "10"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 22,
              "currentBasisStart": 116,
              "currentBasisEnd": 225
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 236,
            "end": 240,
            "pool": [
              "04",
              "05",
              "07",
              "10",
              "24",
              "39",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 1,
              "currentBasisStart": 231,
              "currentBasisEnd": 235
            },
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 241,
            "end": 245,
            "pool": [
              "04",
              "05",
              "07",
              "10",
              "24",
              "39",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 2,
              "currentBasisStart": 231,
              "currentBasisEnd": 240
            },
            "hits": [
              "46"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 246,
            "end": 250,
            "pool": [
              "04",
              "05",
              "07",
              "09",
              "10",
              "24",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 3,
              "currentBasisStart": 231,
              "currentBasisEnd": 245
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 251,
            "end": 255,
            "pool": [
              "04",
              "05",
              "09",
              "10",
              "20",
              "24",
              "39",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 4,
              "currentBasisStart": 231,
              "currentBasisEnd": 250
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 256,
            "end": 260,
            "pool": [
              "04",
              "05",
              "09",
              "10",
              "20",
              "24",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 5,
              "currentBasisStart": 231,
              "currentBasisEnd": 255
            },
            "hits": [
              "20",
              "46"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 261,
            "end": 265,
            "pool": [
              "04",
              "05",
              "09",
              "10",
              "20",
              "24",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 6,
              "currentBasisStart": 231,
              "currentBasisEnd": 260
            },
            "hits": [
              "09",
              "24"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 266,
            "end": 270,
            "pool": [
              "04",
              "05",
              "09",
              "10",
              "20",
              "24",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 7,
              "currentBasisStart": 231,
              "currentBasisEnd": 265
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 271,
            "end": 275,
            "pool": [
              "04",
              "05",
              "09",
              "10",
              "20",
              "24",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 8,
              "currentBasisStart": 231,
              "currentBasisEnd": 270
            },
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 276,
            "end": 280,
            "pool": [
              "04",
              "05",
              "08",
              "09",
              "10",
              "20",
              "24",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 9,
              "currentBasisStart": 231,
              "currentBasisEnd": 275
            },
            "hits": [
              "10"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 281,
            "end": 285,
            "pool": [
              "04",
              "05",
              "08",
              "09",
              "10",
              "20",
              "24",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 10,
              "currentBasisStart": 231,
              "currentBasisEnd": 280
            },
            "hits": [
              "10"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 286,
            "end": 290,
            "pool": [
              "04",
              "05",
              "09",
              "10",
              "19",
              "20",
              "24",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 11,
              "currentBasisStart": 231,
              "currentBasisEnd": 285
            },
            "hits": [
              "24"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 291,
            "end": 295,
            "pool": [
              "04",
              "05",
              "08",
              "09",
              "10",
              "20",
              "24",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 12,
              "currentBasisStart": 231,
              "currentBasisEnd": 290
            },
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 296,
            "end": 300,
            "pool": [
              "04",
              "05",
              "08",
              "09",
              "10",
              "20",
              "24",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 13,
              "currentBasisStart": 231,
              "currentBasisEnd": 295
            },
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 301,
            "end": 305,
            "pool": [
              "04",
              "05",
              "08",
              "09",
              "10",
              "20",
              "24",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 14,
              "currentBasisStart": 231,
              "currentBasisEnd": 300
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 306,
            "end": 310,
            "pool": [
              "04",
              "05",
              "08",
              "09",
              "10",
              "20",
              "24",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 15,
              "currentBasisStart": 231,
              "currentBasisEnd": 305
            },
            "hits": [
              "46"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 311,
            "end": 315,
            "pool": [
              "04",
              "05",
              "08",
              "09",
              "10",
              "13",
              "24",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 16,
              "currentBasisStart": 231,
              "currentBasisEnd": 310
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 316,
            "end": 320,
            "pool": [
              "04",
              "05",
              "08",
              "09",
              "10",
              "13",
              "24",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 17,
              "currentBasisStart": 231,
              "currentBasisEnd": 315
            },
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 321,
            "end": 325,
            "pool": [
              "04",
              "05",
              "08",
              "10",
              "13",
              "20",
              "24",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 18,
              "currentBasisStart": 231,
              "currentBasisEnd": 320
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 326,
            "end": 330,
            "pool": [
              "04",
              "05",
              "07",
              "08",
              "10",
              "13",
              "24",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 19,
              "currentBasisStart": 231,
              "currentBasisEnd": 325
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 331,
            "end": 335,
            "pool": [
              "04",
              "05",
              "07",
              "08",
              "10",
              "13",
              "24",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 20,
              "currentBasisStart": 231,
              "currentBasisEnd": 330
            },
            "hits": [
              "13",
              "24"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 336,
            "end": 340,
            "pool": [
              "04",
              "05",
              "07",
              "10",
              "15",
              "24",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 21,
              "currentBasisStart": 231,
              "currentBasisEnd": 335
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 341,
            "end": 345,
            "pool": [
              "04",
              "05",
              "08",
              "09",
              "10",
              "13",
              "24",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 22,
              "currentBasisStart": 231,
              "currentBasisEnd": 340
            },
            "hits": [
              "04",
              "13",
              "46"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 346,
            "end": 350,
            "pool": [
              "04",
              "05",
              "08",
              "09",
              "10",
              "13",
              "24",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 23,
              "currentBasisStart": 231,
              "currentBasisEnd": 345
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 351,
            "end": 355,
            "pool": [
              "04",
              "05",
              "08",
              "09",
              "10",
              "13",
              "24",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 24,
              "currentBasisStart": 231,
              "currentBasisEnd": 350
            },
            "hits": [
              "24"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 356,
            "end": 360,
            "pool": [
              "04",
              "05",
              "08",
              "10",
              "13",
              "20",
              "24",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 25,
              "currentBasisStart": 231,
              "currentBasisEnd": 355
            },
            "hits": [
              "20"
            ],
            "covered": true
          },
          {
            "phaseStart": 231,
            "phaseEnd": 365,
            "start": 361,
            "end": 365,
            "pool": [
              "04",
              "05",
              "08",
              "10",
              "13",
              "20",
              "24",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 26,
              "currentBasisStart": 231,
              "currentBasisEnd": 360
            },
            "hits": [],
            "covered": false
          }
        ]
      },
      "currentWindow": {
        "start": 366,
        "end": 370,
        "count": 0,
        "expected": 5,
        "basisStart": null,
        "basisEnd": null,
        "basisWindowCount": 0,
        "pool": [
          "01",
          "08",
          "10",
          "17",
          "24",
          "26",
          "30",
          "42"
        ],
        "crossYearPool": {
          "phase": {
            "start": 1,
            "end": 115
          },
          "pool": [
            "01",
            "06",
            "08",
            "09",
            "10",
            "30",
            "40",
            "49"
          ],
          "basis": {
            "historyYearCount": 5,
            "currentWindowCount": 73,
            "currentBasisStart": 1,
            "currentBasisEnd": 365
          }
        },
        "recommendedPool": [
          "01",
          "08",
          "10",
          "17",
          "24",
          "26",
          "30",
          "42"
        ],
        "recommendationMode": "same-year-stage",
        "comparePools": {
          "sameYearOnly": [
            "17",
            "24",
            "26",
            "42"
          ],
          "crossYearOnly": [
            "06",
            "09",
            "40",
            "49"
          ],
          "intersection": [
            "01",
            "08",
            "10",
            "30"
          ]
        },
        "tracking": {
          "status": "watch-current-window",
          "rule": "fixed-8-same-year-stage",
          "noChangeBeforeWindowEnd": true,
          "recalcWhen": "completed-window-miss",
          "stageDecayWhen": "two-completed-window-misses",
          "completedMissStreak": 0
        },
        "hits": [],
        "covered": false,
        "remainingDraws": 5,
        "nextAction": "watch-current-window",
        "switchSignal": "no-current-draws"
      }
    },
    {
      "source": "am",
      "year": "2026",
      "mode": "rolling-contiguous",
      "poolSize": 8,
      "pool": [
        "02",
        "07",
        "17",
        "23",
        "24",
        "26",
        "46",
        "49"
      ],
      "totalWindows": 361,
      "coveredWindows": 298,
      "missCount": 63,
      "hitRate": 82.55,
      "fullCovered": false,
      "missWindows": [
        {
          "start": 6,
          "end": 10,
          "nums": [
            "04",
            "19",
            "21",
            "37"
          ]
        },
        {
          "start": 12,
          "end": 16,
          "nums": [
            "27",
            "28",
            "32",
            "38",
            "41"
          ]
        },
        {
          "start": 13,
          "end": 17,
          "nums": [
            "28",
            "32",
            "38",
            "41",
            "47"
          ]
        },
        {
          "start": 14,
          "end": 18,
          "nums": [
            "28",
            "38",
            "40",
            "41",
            "47"
          ]
        },
        {
          "start": 15,
          "end": 19,
          "nums": [
            "16",
            "38",
            "40",
            "41",
            "47"
          ]
        },
        {
          "start": 16,
          "end": 20,
          "nums": [
            "16",
            "38",
            "40",
            "47"
          ]
        },
        {
          "start": 17,
          "end": 21,
          "nums": [
            "10",
            "16",
            "40",
            "47"
          ]
        },
        {
          "start": 18,
          "end": 22,
          "nums": [
            "10",
            "16",
            "40",
            "47"
          ]
        },
        {
          "start": 19,
          "end": 23,
          "nums": [
            "09",
            "10",
            "16",
            "47"
          ]
        },
        {
          "start": 20,
          "end": 24,
          "nums": [
            "09",
            "10",
            "16",
            "35",
            "47"
          ]
        },
        {
          "start": 21,
          "end": 25,
          "nums": [
            "09",
            "10",
            "16",
            "34",
            "35"
          ]
        },
        {
          "start": 41,
          "end": 45,
          "nums": [
            "01",
            "19",
            "25",
            "28"
          ]
        },
        {
          "start": 42,
          "end": 46,
          "nums": [
            "01",
            "03",
            "19",
            "25",
            "28"
          ]
        },
        {
          "start": 43,
          "end": 47,
          "nums": [
            "01",
            "03",
            "19",
            "28",
            "39"
          ]
        },
        {
          "start": 51,
          "end": 55,
          "nums": [
            "01",
            "14",
            "15",
            "38",
            "48"
          ]
        },
        {
          "start": 52,
          "end": 56,
          "nums": [
            "14",
            "15",
            "38",
            "48"
          ]
        },
        {
          "start": 63,
          "end": 67,
          "nums": [
            "05",
            "18",
            "28",
            "37"
          ]
        },
        {
          "start": 82,
          "end": 86,
          "nums": [
            "05",
            "12",
            "16",
            "19",
            "27"
          ]
        },
        {
          "start": 99,
          "end": 103,
          "nums": [
            "06",
            "12",
            "20",
            "33",
            "39"
          ]
        },
        {
          "start": 100,
          "end": 104,
          "nums": [
            "01",
            "06",
            "20",
            "33",
            "39"
          ]
        },
        {
          "start": 101,
          "end": 105,
          "nums": [
            "01",
            "06",
            "20",
            "28",
            "39"
          ]
        },
        {
          "start": 102,
          "end": 106,
          "nums": [
            "01",
            "06",
            "20",
            "22",
            "28"
          ]
        },
        {
          "start": 108,
          "end": 112,
          "nums": [
            "01",
            "09",
            "16",
            "30",
            "45"
          ]
        },
        {
          "start": 114,
          "end": 118,
          "nums": [
            "04",
            "08",
            "16",
            "22",
            "30"
          ]
        },
        {
          "start": 115,
          "end": 119,
          "nums": [
            "04",
            "08",
            "11",
            "16",
            "22"
          ]
        },
        {
          "start": 116,
          "end": 120,
          "nums": [
            "06",
            "08",
            "11",
            "16",
            "22"
          ]
        },
        {
          "start": 117,
          "end": 121,
          "nums": [
            "06",
            "08",
            "11",
            "16",
            "44"
          ]
        },
        {
          "start": 118,
          "end": 122,
          "nums": [
            "01",
            "06",
            "08",
            "11",
            "44"
          ]
        },
        {
          "start": 143,
          "end": 147,
          "nums": [
            "05",
            "13",
            "42",
            "43",
            "44"
          ]
        },
        {
          "start": 144,
          "end": 148,
          "nums": [
            "05",
            "13",
            "42",
            "43",
            "48"
          ]
        },
        {
          "start": 145,
          "end": 149,
          "nums": [
            "05",
            "13",
            "27",
            "42",
            "48"
          ]
        },
        {
          "start": 146,
          "end": 150,
          "nums": [
            "09",
            "13",
            "27",
            "42",
            "48"
          ]
        },
        {
          "start": 147,
          "end": 151,
          "nums": [
            "09",
            "13",
            "27",
            "31",
            "48"
          ]
        },
        {
          "start": 148,
          "end": 152,
          "nums": [
            "09",
            "27",
            "31",
            "45",
            "48"
          ]
        },
        {
          "start": 149,
          "end": 153,
          "nums": [
            "09",
            "27",
            "31",
            "41",
            "45"
          ]
        },
        {
          "start": 150,
          "end": 154,
          "nums": [
            "09",
            "31",
            "41",
            "45"
          ]
        },
        {
          "start": 161,
          "end": 165,
          "nums": [
            "03",
            "08",
            "21",
            "32",
            "37"
          ]
        },
        {
          "start": 162,
          "end": 166,
          "nums": [
            "03",
            "06",
            "21",
            "32",
            "37"
          ]
        },
        {
          "start": 163,
          "end": 167,
          "nums": [
            "03",
            "06",
            "19",
            "21",
            "37"
          ]
        },
        {
          "start": 164,
          "end": 168,
          "nums": [
            "03",
            "06",
            "15",
            "19",
            "21"
          ]
        },
        {
          "start": 176,
          "end": 180,
          "nums": [
            "10",
            "14",
            "15",
            "18",
            "21"
          ]
        },
        {
          "start": 177,
          "end": 181,
          "nums": [
            "14",
            "15",
            "18",
            "19",
            "21"
          ]
        },
        {
          "start": 178,
          "end": 182,
          "nums": [
            "15",
            "18",
            "19",
            "21",
            "41"
          ]
        },
        {
          "start": 187,
          "end": 191,
          "nums": [
            "01",
            "15",
            "16",
            "29"
          ]
        },
        {
          "start": 188,
          "end": 192,
          "nums": [
            "15",
            "16",
            "25",
            "29"
          ]
        },
        {
          "start": 189,
          "end": 193,
          "nums": [
            "09",
            "15",
            "16",
            "25",
            "29"
          ]
        },
        {
          "start": 199,
          "end": 203,
          "nums": [
            "25",
            "32",
            "36",
            "39",
            "40"
          ]
        },
        {
          "start": 200,
          "end": 204,
          "nums": [
            "05",
            "25",
            "32",
            "39",
            "40"
          ]
        },
        {
          "start": 201,
          "end": 205,
          "nums": [
            "03",
            "05",
            "25",
            "32",
            "40"
          ]
        },
        {
          "start": 202,
          "end": 206,
          "nums": [
            "03",
            "05",
            "25",
            "40",
            "47"
          ]
        },
        {
          "start": 203,
          "end": 207,
          "nums": [
            "03",
            "05",
            "25",
            "31",
            "47"
          ]
        },
        {
          "start": 204,
          "end": 208,
          "nums": [
            "03",
            "05",
            "19",
            "31",
            "47"
          ]
        },
        {
          "start": 205,
          "end": 209,
          "nums": [
            "03",
            "08",
            "19",
            "31",
            "47"
          ]
        },
        {
          "start": 211,
          "end": 215,
          "nums": [
            "01",
            "04",
            "06",
            "14",
            "35"
          ]
        },
        {
          "start": 212,
          "end": 216,
          "nums": [
            "04",
            "06",
            "14",
            "35",
            "37"
          ]
        },
        {
          "start": 266,
          "end": 270,
          "nums": [
            "08",
            "19",
            "22",
            "40"
          ]
        },
        {
          "start": 267,
          "end": 271,
          "nums": [
            "19",
            "22",
            "35",
            "40"
          ]
        },
        {
          "start": 311,
          "end": 315,
          "nums": [
            "31",
            "34",
            "38",
            "43",
            "48"
          ]
        },
        {
          "start": 312,
          "end": 316,
          "nums": [
            "03",
            "31",
            "38",
            "43",
            "48"
          ]
        },
        {
          "start": 338,
          "end": 342,
          "nums": [
            "04",
            "12",
            "14",
            "27",
            "42"
          ]
        },
        {
          "start": 339,
          "end": 343,
          "nums": [
            "01",
            "04",
            "12",
            "14",
            "27"
          ]
        },
        {
          "start": 340,
          "end": 344,
          "nums": [
            "01",
            "04",
            "12",
            "13",
            "27"
          ]
        },
        {
          "start": 355,
          "end": 359,
          "nums": [
            "06",
            "11",
            "20",
            "40",
            "45"
          ]
        }
      ],
      "phasePlan": null,
      "presetThreePhasePlan": null,
      "walkForwardPlan": null,
      "crossYearWalkForwardPlan": null,
      "currentWindow": null
    },
    {
      "source": "am",
      "year": "2027",
      "mode": "fixed-block",
      "poolSize": 8,
      "pool": [],
      "totalWindows": 0,
      "coveredWindows": 0,
      "missCount": 0,
      "hitRate": 0,
      "fullCovered": false,
      "missWindows": [],
      "phasePlan": {
        "phaseCount": 0,
        "fullCovered": true,
        "phases": []
      },
      "presetThreePhasePlan": {
        "phaseCount": 3,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 115,
            "windowCount": 0,
            "pool": [],
            "coveredWindows": 0,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 116,
            "end": 230,
            "windowCount": 0,
            "pool": [],
            "coveredWindows": 0,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 231,
            "end": 365,
            "windowCount": 0,
            "pool": [],
            "coveredWindows": 0,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          }
        ]
      },
      "walkForwardPlan": {
        "totalWindows": 0,
        "coveredWindows": 0,
        "missCount": 0,
        "hitRate": 0,
        "evaluations": []
      },
      "crossYearWalkForwardPlan": {
        "totalWindows": 0,
        "coveredWindows": 0,
        "missCount": 0,
        "hitRate": 0,
        "evaluations": []
      },
      "currentWindow": {
        "start": 1,
        "end": 5,
        "count": 1,
        "expected": 5,
        "basisStart": null,
        "basisEnd": null,
        "basisWindowCount": 0,
        "pool": [],
        "crossYearPool": {
          "phase": {
            "start": 1,
            "end": 115
          },
          "pool": [
            "03",
            "06",
            "08",
            "09",
            "11",
            "16",
            "39",
            "49"
          ],
          "basis": {
            "historyYearCount": 6,
            "currentWindowCount": 0,
            "currentBasisStart": null,
            "currentBasisEnd": null
          }
        },
        "recommendedPool": [],
        "recommendationMode": "same-year-stage",
        "comparePools": {
          "sameYearOnly": [],
          "crossYearOnly": [
            "03",
            "06",
            "08",
            "09",
            "11",
            "16",
            "39",
            "49"
          ],
          "intersection": []
        },
        "tracking": {
          "status": "watch-current-window",
          "rule": "fixed-8-same-year-stage",
          "noChangeBeforeWindowEnd": true,
          "recalcWhen": "completed-window-miss",
          "stageDecayWhen": "two-completed-window-misses",
          "completedMissStreak": 0
        },
        "hits": [],
        "covered": false,
        "remainingDraws": 4,
        "nextAction": "watch-current-window",
        "switchSignal": "active-window-not-covered-yet"
      }
    },
    {
      "source": "am",
      "year": "2027",
      "mode": "rolling-contiguous",
      "poolSize": 8,
      "pool": [],
      "totalWindows": 0,
      "coveredWindows": 0,
      "missCount": 0,
      "hitRate": 0,
      "fullCovered": false,
      "missWindows": [],
      "phasePlan": null,
      "presetThreePhasePlan": null,
      "walkForwardPlan": null,
      "crossYearWalkForwardPlan": null,
      "currentWindow": null
    },
    {
      "source": "hk",
      "year": "2020",
      "mode": "fixed-block",
      "poolSize": 8,
      "pool": [
        "14",
        "21",
        "22",
        "23",
        "28",
        "39",
        "45",
        "49"
      ],
      "totalWindows": 6,
      "coveredWindows": 6,
      "missCount": 0,
      "hitRate": 100,
      "fullCovered": true,
      "missWindows": [],
      "phasePlan": {
        "phaseCount": 1,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 30,
            "windowCount": 6,
            "pool": [
              "02",
              "39",
              "45"
            ],
            "coveredWindows": 6
          }
        ]
      },
      "presetThreePhasePlan": {
        "phaseCount": 3,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 115,
            "windowCount": 6,
            "pool": [
              "14",
              "21",
              "22",
              "23",
              "28",
              "39",
              "45",
              "49"
            ],
            "coveredWindows": 6,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 116,
            "end": 230,
            "windowCount": 0,
            "pool": [],
            "coveredWindows": 0,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 231,
            "end": 365,
            "windowCount": 0,
            "pool": [],
            "coveredWindows": 0,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          }
        ]
      },
      "walkForwardPlan": {
        "totalWindows": 5,
        "coveredWindows": 1,
        "missCount": 4,
        "hitRate": 20,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "basisStart": 1,
            "basisEnd": 5,
            "basisWindowCount": 1,
            "pool": [
              "01"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "basisStart": 1,
            "basisEnd": 10,
            "basisWindowCount": 2,
            "pool": [
              "01",
              "13"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "basisStart": 1,
            "basisEnd": 15,
            "basisWindowCount": 3,
            "pool": [
              "01",
              "02",
              "13"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "basisStart": 1,
            "basisEnd": 20,
            "basisWindowCount": 4,
            "pool": [
              "01",
              "02",
              "45"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "basisStart": 1,
            "basisEnd": 25,
            "basisWindowCount": 5,
            "pool": [
              "02",
              "39",
              "45"
            ],
            "hits": [
              "45"
            ],
            "covered": true
          }
        ]
      },
      "crossYearWalkForwardPlan": {
        "totalWindows": 5,
        "coveredWindows": 1,
        "missCount": 4,
        "hitRate": 20,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "pool": [
              "01",
              "08",
              "38",
              "39",
              "40"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 1,
              "currentBasisStart": 1,
              "currentBasisEnd": 5
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "pool": [
              "01",
              "08",
              "13",
              "20",
              "36",
              "38",
              "39",
              "40"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 2,
              "currentBasisStart": 1,
              "currentBasisEnd": 10
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "pool": [
              "01",
              "02",
              "06",
              "08",
              "13",
              "20",
              "26",
              "36"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 3,
              "currentBasisStart": 1,
              "currentBasisEnd": 15
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "pool": [
              "01",
              "02",
              "06",
              "08",
              "13",
              "20",
              "24",
              "45"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 4,
              "currentBasisStart": 1,
              "currentBasisEnd": 20
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "pool": [
              "01",
              "02",
              "06",
              "08",
              "13",
              "39",
              "44",
              "45"
            ],
            "basis": {
              "historyYearCount": 0,
              "currentWindowCount": 5,
              "currentBasisStart": 1,
              "currentBasisEnd": 25
            },
            "hits": [
              "45"
            ],
            "covered": true
          }
        ]
      },
      "currentWindow": {
        "start": 31,
        "end": 35,
        "count": 0,
        "expected": 5,
        "basisStart": null,
        "basisEnd": null,
        "basisWindowCount": 0,
        "pool": [
          "02",
          "39",
          "45"
        ],
        "crossYearPool": {
          "phase": {
            "start": 1,
            "end": 115
          },
          "pool": [
            "14",
            "21",
            "22",
            "23",
            "28",
            "39",
            "45",
            "49"
          ],
          "basis": {
            "historyYearCount": 0,
            "currentWindowCount": 6,
            "currentBasisStart": 1,
            "currentBasisEnd": 30
          }
        },
        "recommendedPool": [
          "02",
          "39",
          "45"
        ],
        "recommendationMode": "same-year-stage",
        "comparePools": {
          "sameYearOnly": [
            "02"
          ],
          "crossYearOnly": [
            "14",
            "21",
            "22",
            "23",
            "28",
            "49"
          ],
          "intersection": [
            "39",
            "45"
          ]
        },
        "tracking": {
          "status": "watch-current-window",
          "rule": "fixed-8-same-year-stage",
          "noChangeBeforeWindowEnd": true,
          "recalcWhen": "completed-window-miss",
          "stageDecayWhen": "two-completed-window-misses",
          "completedMissStreak": 0
        },
        "hits": [],
        "covered": false,
        "remainingDraws": 5,
        "nextAction": "watch-current-window",
        "switchSignal": "no-current-draws"
      }
    },
    {
      "source": "hk",
      "year": "2020",
      "mode": "rolling-contiguous",
      "poolSize": 8,
      "pool": [
        "14",
        "22",
        "23",
        "24",
        "39",
        "42",
        "44",
        "45"
      ],
      "totalWindows": 26,
      "coveredWindows": 26,
      "missCount": 0,
      "hitRate": 100,
      "fullCovered": true,
      "missWindows": [],
      "phasePlan": null,
      "presetThreePhasePlan": null,
      "walkForwardPlan": null,
      "crossYearWalkForwardPlan": null,
      "currentWindow": null
    },
    {
      "source": "hk",
      "year": "2021",
      "mode": "fixed-block",
      "poolSize": 8,
      "pool": [
        "06",
        "08",
        "12",
        "14",
        "21",
        "22",
        "35",
        "41"
      ],
      "totalWindows": 24,
      "coveredWindows": 24,
      "missCount": 0,
      "hitRate": 100,
      "fullCovered": true,
      "missWindows": [],
      "phasePlan": {
        "phaseCount": 2,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 100,
            "windowCount": 20,
            "pool": [
              "02",
              "04",
              "06",
              "07",
              "12",
              "14",
              "21",
              "48"
            ],
            "coveredWindows": 20
          },
          {
            "start": 101,
            "end": 120,
            "windowCount": 4,
            "pool": [
              "08",
              "41"
            ],
            "coveredWindows": 4
          }
        ]
      },
      "presetThreePhasePlan": {
        "phaseCount": 3,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 115,
            "windowCount": 23,
            "pool": [
              "02",
              "06",
              "08",
              "12",
              "22",
              "27",
              "41",
              "42"
            ],
            "coveredWindows": 23,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 116,
            "end": 230,
            "windowCount": 1,
            "pool": [
              "09"
            ],
            "coveredWindows": 1,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 231,
            "end": 365,
            "windowCount": 0,
            "pool": [],
            "coveredWindows": 0,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          }
        ]
      },
      "walkForwardPlan": {
        "totalWindows": 22,
        "coveredWindows": 8,
        "missCount": 14,
        "hitRate": 36.36,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "basisStart": 1,
            "basisEnd": 5,
            "basisWindowCount": 1,
            "pool": [
              "02"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "basisStart": 1,
            "basisEnd": 10,
            "basisWindowCount": 2,
            "pool": [
              "02",
              "03"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "basisStart": 1,
            "basisEnd": 15,
            "basisWindowCount": 3,
            "pool": [
              "02",
              "22"
            ],
            "hits": [
              "02"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "basisStart": 1,
            "basisEnd": 20,
            "basisWindowCount": 4,
            "pool": [
              "02",
              "22"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "basisStart": 1,
            "basisEnd": 25,
            "basisWindowCount": 5,
            "pool": [
              "02",
              "06",
              "22"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 31,
            "end": 35,
            "basisStart": 1,
            "basisEnd": 30,
            "basisWindowCount": 6,
            "pool": [
              "02",
              "06",
              "21",
              "22"
            ],
            "hits": [
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 36,
            "end": 40,
            "basisStart": 1,
            "basisEnd": 35,
            "basisWindowCount": 7,
            "pool": [
              "06",
              "21",
              "22"
            ],
            "hits": [
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 41,
            "end": 45,
            "basisStart": 1,
            "basisEnd": 40,
            "basisWindowCount": 8,
            "pool": [
              "06",
              "21",
              "22"
            ],
            "hits": [
              "21"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 46,
            "end": 50,
            "basisStart": 1,
            "basisEnd": 45,
            "basisWindowCount": 9,
            "pool": [
              "06",
              "21",
              "22"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 51,
            "end": 55,
            "basisStart": 1,
            "basisEnd": 50,
            "basisWindowCount": 10,
            "pool": [
              "04",
              "06",
              "21",
              "22"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 56,
            "end": 60,
            "basisStart": 1,
            "basisEnd": 55,
            "basisWindowCount": 11,
            "pool": [
              "04",
              "06",
              "07",
              "17",
              "21"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 61,
            "end": 65,
            "basisStart": 1,
            "basisEnd": 60,
            "basisWindowCount": 12,
            "pool": [
              "06",
              "07",
              "17",
              "20",
              "21"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 66,
            "end": 70,
            "basisStart": 1,
            "basisEnd": 65,
            "basisWindowCount": 13,
            "pool": [
              "03",
              "06",
              "07",
              "14",
              "20",
              "21"
            ],
            "hits": [
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 71,
            "end": 75,
            "basisStart": 1,
            "basisEnd": 70,
            "basisWindowCount": 14,
            "pool": [
              "03",
              "06",
              "07",
              "14",
              "20",
              "21"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 76,
            "end": 80,
            "basisStart": 1,
            "basisEnd": 75,
            "basisWindowCount": 15,
            "pool": [
              "03",
              "06",
              "07",
              "08",
              "12",
              "14",
              "21"
            ],
            "hits": [
              "12"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 81,
            "end": 85,
            "basisStart": 1,
            "basisEnd": 80,
            "basisWindowCount": 16,
            "pool": [
              "03",
              "06",
              "07",
              "08",
              "12",
              "14",
              "21"
            ],
            "hits": [
              "12"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 86,
            "end": 90,
            "basisStart": 1,
            "basisEnd": 85,
            "basisWindowCount": 17,
            "pool": [
              "03",
              "06",
              "07",
              "08",
              "12",
              "14",
              "21"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 91,
            "end": 95,
            "basisStart": 1,
            "basisEnd": 90,
            "basisWindowCount": 18,
            "pool": [
              "03",
              "06",
              "07",
              "08",
              "12",
              "14",
              "21",
              "23"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 96,
            "end": 100,
            "basisStart": 1,
            "basisEnd": 95,
            "basisWindowCount": 19,
            "pool": [
              "02",
              "03",
              "06",
              "07",
              "08",
              "12",
              "14",
              "23"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 101,
            "end": 105,
            "basisStart": 1,
            "basisEnd": 100,
            "basisWindowCount": 20,
            "pool": [
              "02",
              "04",
              "06",
              "07",
              "12",
              "14",
              "21",
              "48"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 106,
            "end": 110,
            "basisStart": 1,
            "basisEnd": 105,
            "basisWindowCount": 21,
            "pool": [
              "02",
              "03",
              "06",
              "07",
              "08",
              "12",
              "14",
              "21"
            ],
            "hits": [
              "07",
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 111,
            "end": 115,
            "basisStart": 1,
            "basisEnd": 110,
            "basisWindowCount": 22,
            "pool": [
              "02",
              "03",
              "06",
              "07",
              "08",
              "12",
              "14",
              "21"
            ],
            "hits": [],
            "covered": false
          }
        ]
      },
      "crossYearWalkForwardPlan": {
        "totalWindows": 22,
        "coveredWindows": 13,
        "missCount": 9,
        "hitRate": 59.09,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "pool": [
              "02",
              "06",
              "22",
              "33",
              "34",
              "39",
              "43",
              "45"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 1,
              "currentBasisStart": 1,
              "currentBasisEnd": 5
            },
            "hits": [
              "22"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "pool": [
              "02",
              "03",
              "06",
              "15",
              "17",
              "22",
              "39",
              "45"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 2,
              "currentBasisStart": 1,
              "currentBasisEnd": 10
            },
            "hits": [
              "22"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "pool": [
              "02",
              "03",
              "06",
              "07",
              "22",
              "39",
              "45",
              "49"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 3,
              "currentBasisStart": 1,
              "currentBasisEnd": 15
            },
            "hits": [
              "02"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "pool": [
              "02",
              "06",
              "21",
              "22",
              "39",
              "43",
              "45",
              "49"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 4,
              "currentBasisStart": 1,
              "currentBasisEnd": 20
            },
            "hits": [
              "06",
              "39"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "pool": [
              "02",
              "06",
              "20",
              "21",
              "22",
              "39",
              "43",
              "45"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 5,
              "currentBasisStart": 1,
              "currentBasisEnd": 25
            },
            "hits": [
              "21"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 31,
            "end": 35,
            "pool": [
              "02",
              "06",
              "21",
              "22",
              "39",
              "43",
              "45",
              "49"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 6,
              "currentBasisStart": 1,
              "currentBasisEnd": 30
            },
            "hits": [
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 36,
            "end": 40,
            "pool": [
              "02",
              "06",
              "21",
              "22",
              "30",
              "39",
              "45",
              "49"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 7,
              "currentBasisStart": 1,
              "currentBasisEnd": 35
            },
            "hits": [
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 41,
            "end": 45,
            "pool": [
              "02",
              "06",
              "20",
              "21",
              "22",
              "39",
              "45",
              "49"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 8,
              "currentBasisStart": 1,
              "currentBasisEnd": 40
            },
            "hits": [
              "21",
              "45"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 46,
            "end": 50,
            "pool": [
              "02",
              "06",
              "20",
              "21",
              "22",
              "39",
              "45",
              "49"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 9,
              "currentBasisStart": 1,
              "currentBasisEnd": 45
            },
            "hits": [
              "20"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 51,
            "end": 55,
            "pool": [
              "02",
              "04",
              "06",
              "20",
              "21",
              "22",
              "39",
              "45"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 10,
              "currentBasisStart": 1,
              "currentBasisEnd": 50
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 56,
            "end": 60,
            "pool": [
              "02",
              "04",
              "06",
              "07",
              "17",
              "21",
              "39",
              "45"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 11,
              "currentBasisStart": 1,
              "currentBasisEnd": 55
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 61,
            "end": 65,
            "pool": [
              "02",
              "06",
              "07",
              "17",
              "20",
              "21",
              "39",
              "45"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 12,
              "currentBasisStart": 1,
              "currentBasisEnd": 60
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 66,
            "end": 70,
            "pool": [
              "02",
              "03",
              "06",
              "07",
              "14",
              "20",
              "21",
              "45"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 13,
              "currentBasisStart": 1,
              "currentBasisEnd": 65
            },
            "hits": [
              "06"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 71,
            "end": 75,
            "pool": [
              "02",
              "03",
              "06",
              "07",
              "14",
              "20",
              "21",
              "45"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 14,
              "currentBasisStart": 1,
              "currentBasisEnd": 70
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 76,
            "end": 80,
            "pool": [
              "02",
              "03",
              "06",
              "07",
              "08",
              "12",
              "14",
              "21"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 15,
              "currentBasisStart": 1,
              "currentBasisEnd": 75
            },
            "hits": [
              "12"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 81,
            "end": 85,
            "pool": [
              "03",
              "06",
              "07",
              "08",
              "12",
              "14",
              "21",
              "39"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 16,
              "currentBasisStart": 1,
              "currentBasisEnd": 80
            },
            "hits": [
              "12"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 86,
            "end": 90,
            "pool": [
              "02",
              "03",
              "06",
              "07",
              "08",
              "12",
              "14",
              "21"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 17,
              "currentBasisStart": 1,
              "currentBasisEnd": 85
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 91,
            "end": 95,
            "pool": [
              "03",
              "06",
              "07",
              "08",
              "12",
              "14",
              "21",
              "23"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 18,
              "currentBasisStart": 1,
              "currentBasisEnd": 90
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 96,
            "end": 100,
            "pool": [
              "02",
              "03",
              "06",
              "07",
              "08",
              "12",
              "14",
              "23"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 19,
              "currentBasisStart": 1,
              "currentBasisEnd": 95
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 101,
            "end": 105,
            "pool": [
              "02",
              "04",
              "06",
              "07",
              "12",
              "14",
              "21",
              "48"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 20,
              "currentBasisStart": 1,
              "currentBasisEnd": 100
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 106,
            "end": 110,
            "pool": [
              "02",
              "03",
              "06",
              "07",
              "08",
              "12",
              "14",
              "21"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 21,
              "currentBasisStart": 1,
              "currentBasisEnd": 105
            },
            "hits": [
              "07",
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 111,
            "end": 115,
            "pool": [
              "02",
              "03",
              "06",
              "07",
              "08",
              "12",
              "14",
              "21"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 22,
              "currentBasisStart": 1,
              "currentBasisEnd": 110
            },
            "hits": [],
            "covered": false
          }
        ]
      },
      "currentWindow": {
        "start": 121,
        "end": 125,
        "count": 3,
        "expected": 5,
        "basisStart": null,
        "basisEnd": null,
        "basisWindowCount": 0,
        "pool": [
          "08",
          "41"
        ],
        "crossYearPool": {
          "phase": {
            "start": 116,
            "end": 230
          },
          "pool": [
            "09",
            "23",
            "35",
            "39",
            "41"
          ],
          "basis": {
            "historyYearCount": 0,
            "currentWindowCount": 1,
            "currentBasisStart": 116,
            "currentBasisEnd": 120
          }
        },
        "recommendedPool": [
          "08",
          "41"
        ],
        "recommendationMode": "same-year-stage",
        "comparePools": {
          "sameYearOnly": [
            "08"
          ],
          "crossYearOnly": [
            "09",
            "23",
            "35",
            "39"
          ],
          "intersection": [
            "41"
          ]
        },
        "tracking": {
          "status": "watch-current-window",
          "rule": "fixed-8-same-year-stage",
          "noChangeBeforeWindowEnd": true,
          "recalcWhen": "completed-window-miss",
          "stageDecayWhen": "two-completed-window-misses",
          "completedMissStreak": 0
        },
        "hits": [],
        "covered": false,
        "remainingDraws": 2,
        "nextAction": "watch-current-window",
        "switchSignal": "active-window-not-covered-yet"
      }
    },
    {
      "source": "hk",
      "year": "2021",
      "mode": "rolling-contiguous",
      "poolSize": 8,
      "pool": [
        "02",
        "06",
        "08",
        "14",
        "20",
        "40",
        "41",
        "49"
      ],
      "totalWindows": 119,
      "coveredWindows": 117,
      "missCount": 2,
      "hitRate": 98.32,
      "fullCovered": false,
      "missWindows": [
        {
          "start": 6,
          "end": 10,
          "nums": [
            "03",
            "15",
            "17",
            "22",
            "48"
          ]
        },
        {
          "start": 12,
          "end": 16,
          "nums": [
            "07",
            "10",
            "16",
            "21",
            "22"
          ]
        }
      ],
      "phasePlan": null,
      "presetThreePhasePlan": null,
      "walkForwardPlan": null,
      "crossYearWalkForwardPlan": null,
      "currentWindow": null
    },
    {
      "source": "hk",
      "year": "2022",
      "mode": "fixed-block",
      "poolSize": 8,
      "pool": [
        "05",
        "10",
        "13",
        "20",
        "34",
        "42",
        "44",
        "46"
      ],
      "totalWindows": 22,
      "coveredWindows": 22,
      "missCount": 0,
      "hitRate": 100,
      "fullCovered": true,
      "missWindows": [],
      "phasePlan": {
        "phaseCount": 1,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 110,
            "windowCount": 22,
            "pool": [
              "10",
              "13",
              "20",
              "36",
              "42",
              "44",
              "46"
            ],
            "coveredWindows": 22
          }
        ]
      },
      "presetThreePhasePlan": {
        "phaseCount": 3,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 115,
            "windowCount": 22,
            "pool": [
              "05",
              "10",
              "13",
              "20",
              "34",
              "42",
              "44",
              "46"
            ],
            "coveredWindows": 22,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 116,
            "end": 230,
            "windowCount": 0,
            "pool": [],
            "coveredWindows": 0,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 231,
            "end": 365,
            "windowCount": 0,
            "pool": [],
            "coveredWindows": 0,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          }
        ]
      },
      "walkForwardPlan": {
        "totalWindows": 21,
        "coveredWindows": 5,
        "missCount": 16,
        "hitRate": 23.81,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "basisStart": 1,
            "basisEnd": 5,
            "basisWindowCount": 1,
            "pool": [
              "02"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "basisStart": 1,
            "basisEnd": 10,
            "basisWindowCount": 2,
            "pool": [
              "02",
              "08"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "basisStart": 1,
            "basisEnd": 15,
            "basisWindowCount": 3,
            "pool": [
              "02",
              "12"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "basisStart": 1,
            "basisEnd": 20,
            "basisWindowCount": 4,
            "pool": [
              "02",
              "03",
              "12"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "basisStart": 1,
            "basisEnd": 25,
            "basisWindowCount": 5,
            "pool": [
              "02",
              "03",
              "12",
              "18"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 31,
            "end": 35,
            "basisStart": 1,
            "basisEnd": 30,
            "basisWindowCount": 6,
            "pool": [
              "03",
              "12",
              "18",
              "33"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 36,
            "end": 40,
            "basisStart": 1,
            "basisEnd": 35,
            "basisWindowCount": 7,
            "pool": [
              "02",
              "12",
              "18",
              "34"
            ],
            "hits": [
              "34"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 41,
            "end": 45,
            "basisStart": 1,
            "basisEnd": 40,
            "basisWindowCount": 8,
            "pool": [
              "02",
              "12",
              "18",
              "34"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 46,
            "end": 50,
            "basisStart": 1,
            "basisEnd": 45,
            "basisWindowCount": 9,
            "pool": [
              "02",
              "12",
              "25",
              "34"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 51,
            "end": 55,
            "basisStart": 1,
            "basisEnd": 50,
            "basisWindowCount": 10,
            "pool": [
              "01",
              "02",
              "08",
              "25",
              "34"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 56,
            "end": 60,
            "basisStart": 1,
            "basisEnd": 55,
            "basisWindowCount": 11,
            "pool": [
              "01",
              "05",
              "08",
              "25",
              "34"
            ],
            "hits": [
              "34"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 61,
            "end": 65,
            "basisStart": 1,
            "basisEnd": 60,
            "basisWindowCount": 12,
            "pool": [
              "01",
              "05",
              "08",
              "25",
              "34"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 66,
            "end": 70,
            "basisStart": 1,
            "basisEnd": 65,
            "basisWindowCount": 13,
            "pool": [
              "01",
              "03",
              "05",
              "08",
              "25",
              "34"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 71,
            "end": 75,
            "basisStart": 1,
            "basisEnd": 70,
            "basisWindowCount": 14,
            "pool": [
              "01",
              "08",
              "13",
              "18",
              "33",
              "34"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 76,
            "end": 80,
            "basisStart": 1,
            "basisEnd": 75,
            "basisWindowCount": 15,
            "pool": [
              "02",
              "03",
              "12",
              "13",
              "18",
              "34"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 81,
            "end": 85,
            "basisStart": 1,
            "basisEnd": 80,
            "basisWindowCount": 16,
            "pool": [
              "01",
              "03",
              "05",
              "11",
              "25",
              "34"
            ],
            "hits": [
              "11"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 86,
            "end": 90,
            "basisStart": 1,
            "basisEnd": 85,
            "basisWindowCount": 17,
            "pool": [
              "01",
              "03",
              "05",
              "25",
              "34",
              "46"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 91,
            "end": 95,
            "basisStart": 1,
            "basisEnd": 90,
            "basisWindowCount": 18,
            "pool": [
              "01",
              "05",
              "20",
              "25",
              "34",
              "46"
            ],
            "hits": [
              "46"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 96,
            "end": 100,
            "basisStart": 1,
            "basisEnd": 95,
            "basisWindowCount": 19,
            "pool": [
              "01",
              "05",
              "20",
              "25",
              "34",
              "46"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 101,
            "end": 105,
            "basisStart": 1,
            "basisEnd": 100,
            "basisWindowCount": 20,
            "pool": [
              "01",
              "05",
              "07",
              "20",
              "25",
              "34",
              "46"
            ],
            "hits": [
              "05",
              "07"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 106,
            "end": 110,
            "basisStart": 1,
            "basisEnd": 105,
            "basisWindowCount": 21,
            "pool": [
              "01",
              "05",
              "07",
              "20",
              "25",
              "34",
              "46"
            ],
            "hits": [],
            "covered": false
          }
        ]
      },
      "crossYearWalkForwardPlan": {
        "totalWindows": 21,
        "coveredWindows": 9,
        "missCount": 12,
        "hitRate": 42.86,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "pool": [
              "02",
              "08",
              "14",
              "20",
              "21",
              "39",
              "41",
              "45"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 1,
              "currentBasisStart": 1,
              "currentBasisEnd": 5
            },
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "pool": [
              "02",
              "08",
              "14",
              "20",
              "21",
              "39",
              "41",
              "45"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 2,
              "currentBasisStart": 1,
              "currentBasisEnd": 10
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "pool": [
              "02",
              "08",
              "12",
              "20",
              "21",
              "39",
              "41",
              "45"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 3,
              "currentBasisStart": 1,
              "currentBasisEnd": 15
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "pool": [
              "02",
              "03",
              "08",
              "12",
              "20",
              "21",
              "39",
              "41"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 4,
              "currentBasisStart": 1,
              "currentBasisEnd": 20
            },
            "hits": [
              "41"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "pool": [
              "02",
              "03",
              "08",
              "12",
              "18",
              "20",
              "39",
              "41"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 5,
              "currentBasisStart": 1,
              "currentBasisEnd": 25
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 31,
            "end": 35,
            "pool": [
              "02",
              "03",
              "08",
              "12",
              "18",
              "33",
              "39",
              "41"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 6,
              "currentBasisStart": 1,
              "currentBasisEnd": 30
            },
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 36,
            "end": 40,
            "pool": [
              "02",
              "08",
              "12",
              "18",
              "20",
              "34",
              "39",
              "41"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 7,
              "currentBasisStart": 1,
              "currentBasisEnd": 35
            },
            "hits": [
              "34",
              "41"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 41,
            "end": 45,
            "pool": [
              "02",
              "08",
              "12",
              "18",
              "20",
              "34",
              "39",
              "41"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 8,
              "currentBasisStart": 1,
              "currentBasisEnd": 40
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 46,
            "end": 50,
            "pool": [
              "02",
              "08",
              "12",
              "20",
              "25",
              "34",
              "39",
              "41"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 9,
              "currentBasisStart": 1,
              "currentBasisEnd": 45
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 51,
            "end": 55,
            "pool": [
              "01",
              "02",
              "03",
              "08",
              "25",
              "34",
              "39",
              "41"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 10,
              "currentBasisStart": 1,
              "currentBasisEnd": 50
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 56,
            "end": 60,
            "pool": [
              "01",
              "02",
              "03",
              "05",
              "08",
              "25",
              "34",
              "41"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 11,
              "currentBasisStart": 1,
              "currentBasisEnd": 55
            },
            "hits": [
              "34"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 61,
            "end": 65,
            "pool": [
              "01",
              "02",
              "03",
              "05",
              "08",
              "25",
              "34",
              "41"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 12,
              "currentBasisStart": 1,
              "currentBasisEnd": 60
            },
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 66,
            "end": 70,
            "pool": [
              "01",
              "02",
              "03",
              "05",
              "08",
              "25",
              "34",
              "41"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 13,
              "currentBasisStart": 1,
              "currentBasisEnd": 65
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 71,
            "end": 75,
            "pool": [
              "01",
              "02",
              "08",
              "13",
              "18",
              "33",
              "34",
              "41"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 14,
              "currentBasisStart": 1,
              "currentBasisEnd": 70
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 76,
            "end": 80,
            "pool": [
              "02",
              "03",
              "08",
              "12",
              "13",
              "18",
              "34",
              "41"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 15,
              "currentBasisStart": 1,
              "currentBasisEnd": 75
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 81,
            "end": 85,
            "pool": [
              "01",
              "02",
              "03",
              "05",
              "08",
              "11",
              "25",
              "34"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 16,
              "currentBasisStart": 1,
              "currentBasisEnd": 80
            },
            "hits": [
              "11"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 86,
            "end": 90,
            "pool": [
              "01",
              "02",
              "03",
              "05",
              "08",
              "25",
              "34",
              "46"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 17,
              "currentBasisStart": 1,
              "currentBasisEnd": 85
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 91,
            "end": 95,
            "pool": [
              "01",
              "02",
              "03",
              "05",
              "20",
              "25",
              "34",
              "46"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 18,
              "currentBasisStart": 1,
              "currentBasisEnd": 90
            },
            "hits": [
              "46"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 96,
            "end": 100,
            "pool": [
              "01",
              "02",
              "03",
              "05",
              "20",
              "25",
              "34",
              "46"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 19,
              "currentBasisStart": 1,
              "currentBasisEnd": 95
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 101,
            "end": 105,
            "pool": [
              "01",
              "02",
              "05",
              "07",
              "20",
              "25",
              "34",
              "46"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 20,
              "currentBasisStart": 1,
              "currentBasisEnd": 100
            },
            "hits": [
              "05",
              "07"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 106,
            "end": 110,
            "pool": [
              "01",
              "02",
              "05",
              "07",
              "20",
              "25",
              "34",
              "46"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 21,
              "currentBasisStart": 1,
              "currentBasisEnd": 105
            },
            "hits": [],
            "covered": false
          }
        ]
      },
      "currentWindow": {
        "start": 111,
        "end": 115,
        "count": 1,
        "expected": 5,
        "basisStart": null,
        "basisEnd": null,
        "basisWindowCount": 0,
        "pool": [
          "10",
          "13",
          "20",
          "36",
          "42",
          "44",
          "46"
        ],
        "crossYearPool": {
          "phase": {
            "start": 1,
            "end": 115
          },
          "pool": [
            "05",
            "10",
            "20",
            "22",
            "34",
            "42",
            "44",
            "46"
          ],
          "basis": {
            "historyYearCount": 2,
            "currentWindowCount": 22,
            "currentBasisStart": 1,
            "currentBasisEnd": 110
          }
        },
        "recommendedPool": [
          "10",
          "13",
          "20",
          "36",
          "42",
          "44",
          "46"
        ],
        "recommendationMode": "same-year-stage",
        "comparePools": {
          "sameYearOnly": [
            "13",
            "36"
          ],
          "crossYearOnly": [
            "05",
            "22",
            "34"
          ],
          "intersection": [
            "10",
            "20",
            "42",
            "44",
            "46"
          ]
        },
        "tracking": {
          "status": "watch-current-window",
          "rule": "fixed-8-same-year-stage",
          "noChangeBeforeWindowEnd": true,
          "recalcWhen": "completed-window-miss",
          "stageDecayWhen": "two-completed-window-misses",
          "completedMissStreak": 0
        },
        "hits": [],
        "covered": false,
        "remainingDraws": 4,
        "nextAction": "watch-current-window",
        "switchSignal": "active-window-not-covered-yet"
      }
    },
    {
      "source": "hk",
      "year": "2022",
      "mode": "rolling-contiguous",
      "poolSize": 8,
      "pool": [
        "01",
        "05",
        "11",
        "20",
        "25",
        "34",
        "42",
        "46"
      ],
      "totalWindows": 107,
      "coveredWindows": 104,
      "missCount": 3,
      "hitRate": 97.2,
      "fullCovered": false,
      "missWindows": [
        {
          "start": 37,
          "end": 41,
          "nums": [
            "13",
            "15",
            "41",
            "44",
            "48"
          ]
        },
        {
          "start": 48,
          "end": 52,
          "nums": [
            "13",
            "14",
            "29",
            "44",
            "47"
          ]
        },
        {
          "start": 102,
          "end": 106,
          "nums": [
            "07",
            "08",
            "10",
            "21",
            "30"
          ]
        }
      ],
      "phasePlan": null,
      "presetThreePhasePlan": null,
      "walkForwardPlan": null,
      "crossYearWalkForwardPlan": null,
      "currentWindow": null
    },
    {
      "source": "hk",
      "year": "2023",
      "mode": "fixed-block",
      "poolSize": 8,
      "pool": [
        "01",
        "03",
        "07",
        "11",
        "20",
        "26",
        "40",
        "44"
      ],
      "totalWindows": 29,
      "coveredWindows": 29,
      "missCount": 0,
      "hitRate": 100,
      "fullCovered": true,
      "missWindows": [],
      "phasePlan": {
        "phaseCount": 2,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 135,
            "windowCount": 27,
            "pool": [
              "01",
              "03",
              "04",
              "07",
              "14",
              "16",
              "20",
              "26"
            ],
            "coveredWindows": 27
          },
          {
            "start": 136,
            "end": 145,
            "windowCount": 2,
            "pool": [
              "06",
              "08"
            ],
            "coveredWindows": 2
          }
        ]
      },
      "presetThreePhasePlan": {
        "phaseCount": 3,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 115,
            "windowCount": 23,
            "pool": [
              "03",
              "04",
              "06",
              "07",
              "11",
              "12",
              "16",
              "40"
            ],
            "coveredWindows": 23,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 116,
            "end": 230,
            "windowCount": 6,
            "pool": [
              "06",
              "08",
              "20",
              "24",
              "28",
              "32",
              "36",
              "48"
            ],
            "coveredWindows": 6,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 231,
            "end": 365,
            "windowCount": 0,
            "pool": [],
            "coveredWindows": 0,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          }
        ]
      },
      "walkForwardPlan": {
        "totalWindows": 27,
        "coveredWindows": 9,
        "missCount": 18,
        "hitRate": 33.33,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "basisStart": 1,
            "basisEnd": 5,
            "basisWindowCount": 1,
            "pool": [
              "01"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "basisStart": 1,
            "basisEnd": 10,
            "basisWindowCount": 2,
            "pool": [
              "18"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "basisStart": 1,
            "basisEnd": 15,
            "basisWindowCount": 3,
            "pool": [
              "23"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "basisStart": 1,
            "basisEnd": 20,
            "basisWindowCount": 4,
            "pool": [
              "04",
              "23"
            ],
            "hits": [
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "basisStart": 1,
            "basisEnd": 25,
            "basisWindowCount": 5,
            "pool": [
              "04",
              "23"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 31,
            "end": 35,
            "basisStart": 1,
            "basisEnd": 30,
            "basisWindowCount": 6,
            "pool": [
              "03",
              "04",
              "23"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 36,
            "end": 40,
            "basisStart": 1,
            "basisEnd": 35,
            "basisWindowCount": 7,
            "pool": [
              "03",
              "04",
              "10",
              "23"
            ],
            "hits": [
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 41,
            "end": 45,
            "basisStart": 1,
            "basisEnd": 40,
            "basisWindowCount": 8,
            "pool": [
              "03",
              "04",
              "10",
              "23"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 46,
            "end": 50,
            "basisStart": 1,
            "basisEnd": 45,
            "basisWindowCount": 9,
            "pool": [
              "04",
              "40",
              "43"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 51,
            "end": 55,
            "basisStart": 1,
            "basisEnd": 50,
            "basisWindowCount": 10,
            "pool": [
              "02",
              "04",
              "40",
              "43"
            ],
            "hits": [
              "43"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 56,
            "end": 60,
            "basisStart": 1,
            "basisEnd": 55,
            "basisWindowCount": 11,
            "pool": [
              "02",
              "04",
              "40",
              "43"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 61,
            "end": 65,
            "basisStart": 1,
            "basisEnd": 60,
            "basisWindowCount": 12,
            "pool": [
              "02",
              "04",
              "12",
              "40",
              "43"
            ],
            "hits": [
              "02",
              "04",
              "40"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 66,
            "end": 70,
            "basisStart": 1,
            "basisEnd": 65,
            "basisWindowCount": 13,
            "pool": [
              "02",
              "04",
              "12",
              "40",
              "43"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 71,
            "end": 75,
            "basisStart": 1,
            "basisEnd": 70,
            "basisWindowCount": 14,
            "pool": [
              "02",
              "04",
              "26",
              "40",
              "43"
            ],
            "hits": [
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 76,
            "end": 80,
            "basisStart": 1,
            "basisEnd": 75,
            "basisWindowCount": 15,
            "pool": [
              "02",
              "04",
              "26",
              "40",
              "43"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 81,
            "end": 85,
            "basisStart": 1,
            "basisEnd": 80,
            "basisWindowCount": 16,
            "pool": [
              "03",
              "04",
              "06",
              "12",
              "27",
              "40"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 86,
            "end": 90,
            "basisStart": 1,
            "basisEnd": 85,
            "basisWindowCount": 17,
            "pool": [
              "04",
              "06",
              "12",
              "14",
              "27",
              "40"
            ],
            "hits": [
              "12",
              "40"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 91,
            "end": 95,
            "basisStart": 1,
            "basisEnd": 90,
            "basisWindowCount": 18,
            "pool": [
              "04",
              "06",
              "12",
              "14",
              "27",
              "40"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 96,
            "end": 100,
            "basisStart": 1,
            "basisEnd": 95,
            "basisWindowCount": 19,
            "pool": [
              "04",
              "06",
              "08",
              "12",
              "14",
              "27",
              "40"
            ],
            "hits": [
              "04",
              "12"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 101,
            "end": 105,
            "basisStart": 1,
            "basisEnd": 100,
            "basisWindowCount": 20,
            "pool": [
              "04",
              "06",
              "08",
              "12",
              "14",
              "27",
              "40"
            ],
            "hits": [
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 106,
            "end": 110,
            "basisStart": 1,
            "basisEnd": 105,
            "basisWindowCount": 21,
            "pool": [
              "04",
              "06",
              "08",
              "12",
              "14",
              "27",
              "40"
            ],
            "hits": [
              "12"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 111,
            "end": 115,
            "basisStart": 1,
            "basisEnd": 110,
            "basisWindowCount": 22,
            "pool": [
              "04",
              "06",
              "08",
              "12",
              "14",
              "27",
              "40"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 121,
            "end": 125,
            "basisStart": 116,
            "basisEnd": 120,
            "basisWindowCount": 1,
            "pool": [
              "04"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 126,
            "end": 130,
            "basisStart": 116,
            "basisEnd": 125,
            "basisWindowCount": 2,
            "pool": [
              "44"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 131,
            "end": 135,
            "basisStart": 116,
            "basisEnd": 130,
            "basisWindowCount": 3,
            "pool": [
              "04",
              "24"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 136,
            "end": 140,
            "basisStart": 116,
            "basisEnd": 135,
            "basisWindowCount": 4,
            "pool": [
              "04",
              "05",
              "24"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 141,
            "end": 145,
            "basisStart": 116,
            "basisEnd": 140,
            "basisWindowCount": 5,
            "pool": [
              "05",
              "08",
              "24"
            ],
            "hits": [],
            "covered": false
          }
        ]
      },
      "crossYearWalkForwardPlan": {
        "totalWindows": 27,
        "coveredWindows": 15,
        "missCount": 12,
        "hitRate": 55.56,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "pool": [
              "01",
              "02",
              "08",
              "20",
              "21",
              "41",
              "42",
              "46"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 1,
              "currentBasisStart": 1,
              "currentBasisEnd": 5
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "pool": [
              "02",
              "08",
              "18",
              "20",
              "21",
              "41",
              "42",
              "46"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 2,
              "currentBasisStart": 1,
              "currentBasisEnd": 10
            },
            "hits": [
              "20"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "pool": [
              "02",
              "08",
              "20",
              "21",
              "23",
              "41",
              "42",
              "46"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 3,
              "currentBasisStart": 1,
              "currentBasisEnd": 15
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "pool": [
              "02",
              "04",
              "08",
              "20",
              "23",
              "41",
              "42",
              "46"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 4,
              "currentBasisStart": 1,
              "currentBasisEnd": 20
            },
            "hits": [
              "04"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "pool": [
              "02",
              "03",
              "04",
              "08",
              "20",
              "23",
              "41",
              "46"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 5,
              "currentBasisStart": 1,
              "currentBasisEnd": 25
            },
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 31,
            "end": 35,
            "pool": [
              "02",
              "03",
              "04",
              "08",
              "20",
              "23",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 6,
              "currentBasisStart": 1,
              "currentBasisEnd": 30
            },
            "hits": [
              "20"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 36,
            "end": 40,
            "pool": [
              "02",
              "03",
              "04",
              "08",
              "10",
              "20",
              "23",
              "46"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 7,
              "currentBasisStart": 1,
              "currentBasisEnd": 35
            },
            "hits": [
              "04",
              "20"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 41,
            "end": 45,
            "pool": [
              "02",
              "03",
              "04",
              "08",
              "10",
              "20",
              "23",
              "46"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 8,
              "currentBasisStart": 1,
              "currentBasisEnd": 40
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 46,
            "end": 50,
            "pool": [
              "02",
              "03",
              "04",
              "08",
              "20",
              "40",
              "43",
              "46"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 9,
              "currentBasisStart": 1,
              "currentBasisEnd": 45
            },
            "hits": [
              "02"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 51,
            "end": 55,
            "pool": [
              "02",
              "03",
              "04",
              "08",
              "20",
              "40",
              "43",
              "46"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 10,
              "currentBasisStart": 1,
              "currentBasisEnd": 50
            },
            "hits": [
              "43"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 56,
            "end": 60,
            "pool": [
              "02",
              "03",
              "04",
              "20",
              "40",
              "43",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 11,
              "currentBasisStart": 1,
              "currentBasisEnd": 55
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 61,
            "end": 65,
            "pool": [
              "02",
              "03",
              "04",
              "12",
              "20",
              "40",
              "43",
              "44"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 12,
              "currentBasisStart": 1,
              "currentBasisEnd": 60
            },
            "hits": [
              "02",
              "04",
              "40"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 66,
            "end": 70,
            "pool": [
              "02",
              "03",
              "04",
              "12",
              "20",
              "40",
              "43",
              "44"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 13,
              "currentBasisStart": 1,
              "currentBasisEnd": 65
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 71,
            "end": 75,
            "pool": [
              "02",
              "04",
              "20",
              "26",
              "39",
              "40",
              "43",
              "44"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 14,
              "currentBasisStart": 1,
              "currentBasisEnd": 70
            },
            "hits": [
              "04",
              "39"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 76,
            "end": 80,
            "pool": [
              "02",
              "04",
              "20",
              "26",
              "39",
              "40",
              "43",
              "44"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 15,
              "currentBasisStart": 1,
              "currentBasisEnd": 75
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 81,
            "end": 85,
            "pool": [
              "02",
              "03",
              "04",
              "06",
              "12",
              "20",
              "27",
              "40"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 16,
              "currentBasisStart": 1,
              "currentBasisEnd": 80
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 86,
            "end": 90,
            "pool": [
              "02",
              "04",
              "06",
              "12",
              "14",
              "20",
              "27",
              "40"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 17,
              "currentBasisStart": 1,
              "currentBasisEnd": 85
            },
            "hits": [
              "12",
              "40"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 91,
            "end": 95,
            "pool": [
              "02",
              "04",
              "06",
              "12",
              "14",
              "20",
              "27",
              "40"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 18,
              "currentBasisStart": 1,
              "currentBasisEnd": 90
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 96,
            "end": 100,
            "pool": [
              "02",
              "04",
              "06",
              "08",
              "12",
              "14",
              "20",
              "40"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 19,
              "currentBasisStart": 1,
              "currentBasisEnd": 95
            },
            "hits": [
              "04",
              "12"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 101,
            "end": 105,
            "pool": [
              "02",
              "04",
              "06",
              "08",
              "12",
              "14",
              "20",
              "40"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 20,
              "currentBasisStart": 1,
              "currentBasisEnd": 100
            },
            "hits": [
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 106,
            "end": 110,
            "pool": [
              "02",
              "04",
              "06",
              "08",
              "12",
              "14",
              "20",
              "40"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 21,
              "currentBasisStart": 1,
              "currentBasisEnd": 105
            },
            "hits": [
              "12"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 111,
            "end": 115,
            "pool": [
              "02",
              "04",
              "06",
              "08",
              "12",
              "14",
              "20",
              "40"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 22,
              "currentBasisStart": 1,
              "currentBasisEnd": 110
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 121,
            "end": 125,
            "pool": [
              "04",
              "08",
              "09",
              "23",
              "31",
              "35",
              "40",
              "44"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 1,
              "currentBasisStart": 116,
              "currentBasisEnd": 120
            },
            "hits": [
              "44"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 126,
            "end": 130,
            "pool": [
              "01",
              "04",
              "08",
              "09",
              "24",
              "26",
              "31",
              "44"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 2,
              "currentBasisStart": 116,
              "currentBasisEnd": 125
            },
            "hits": [
              "24"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 131,
            "end": 135,
            "pool": [
              "01",
              "04",
              "08",
              "09",
              "11",
              "23",
              "24",
              "44"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 3,
              "currentBasisStart": 116,
              "currentBasisEnd": 130
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 136,
            "end": 140,
            "pool": [
              "01",
              "04",
              "05",
              "07",
              "09",
              "23",
              "24",
              "44"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 4,
              "currentBasisStart": 116,
              "currentBasisEnd": 135
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 141,
            "end": 145,
            "pool": [
              "01",
              "05",
              "08",
              "09",
              "23",
              "24",
              "40",
              "44"
            ],
            "basis": {
              "historyYearCount": 1,
              "currentWindowCount": 5,
              "currentBasisStart": 116,
              "currentBasisEnd": 140
            },
            "hits": [],
            "covered": false
          }
        ]
      },
      "currentWindow": {
        "start": 146,
        "end": 150,
        "count": 1,
        "expected": 5,
        "basisStart": null,
        "basisEnd": null,
        "basisWindowCount": 0,
        "pool": [
          "06",
          "08"
        ],
        "crossYearPool": {
          "phase": {
            "start": 116,
            "end": 230
          },
          "pool": [
            "06",
            "08",
            "20",
            "24",
            "28",
            "32",
            "36",
            "48"
          ],
          "basis": {
            "historyYearCount": 1,
            "currentWindowCount": 6,
            "currentBasisStart": 116,
            "currentBasisEnd": 145
          }
        },
        "recommendedPool": [
          "06",
          "08"
        ],
        "recommendationMode": "same-year-stage",
        "comparePools": {
          "sameYearOnly": [],
          "crossYearOnly": [
            "20",
            "24",
            "28",
            "32",
            "36",
            "48"
          ],
          "intersection": [
            "06",
            "08"
          ]
        },
        "tracking": {
          "status": "watch-current-window",
          "rule": "fixed-8-same-year-stage",
          "noChangeBeforeWindowEnd": true,
          "recalcWhen": "completed-window-miss",
          "stageDecayWhen": "two-completed-window-misses",
          "completedMissStreak": 0
        },
        "hits": [],
        "covered": false,
        "remainingDraws": 4,
        "nextAction": "watch-current-window",
        "switchSignal": "active-window-not-covered-yet"
      }
    },
    {
      "source": "hk",
      "year": "2023",
      "mode": "rolling-contiguous",
      "poolSize": 8,
      "pool": [
        "01",
        "03",
        "06",
        "07",
        "11",
        "12",
        "40",
        "44"
      ],
      "totalWindows": 142,
      "coveredWindows": 137,
      "missCount": 5,
      "hitRate": 96.48,
      "fullCovered": false,
      "missWindows": [
        {
          "start": 4,
          "end": 8,
          "nums": [
            "09",
            "13",
            "18",
            "23"
          ]
        },
        {
          "start": 36,
          "end": 40,
          "nums": [
            "04",
            "20",
            "22",
            "24",
            "25"
          ]
        },
        {
          "start": 73,
          "end": 77,
          "nums": [
            "04",
            "13",
            "18",
            "27",
            "36"
          ]
        },
        {
          "start": 74,
          "end": 78,
          "nums": [
            "13",
            "18",
            "27",
            "33",
            "36"
          ]
        },
        {
          "start": 80,
          "end": 84,
          "nums": [
            "09",
            "14",
            "39",
            "42",
            "47"
          ]
        }
      ],
      "phasePlan": null,
      "presetThreePhasePlan": null,
      "walkForwardPlan": null,
      "crossYearWalkForwardPlan": null,
      "currentWindow": null
    },
    {
      "source": "hk",
      "year": "2024",
      "mode": "fixed-block",
      "poolSize": 8,
      "pool": [
        "02",
        "08",
        "13",
        "14",
        "23",
        "25",
        "38",
        "45"
      ],
      "totalWindows": 28,
      "coveredWindows": 28,
      "missCount": 0,
      "hitRate": 100,
      "fullCovered": true,
      "missWindows": [],
      "phasePlan": {
        "phaseCount": 2,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 100,
            "windowCount": 20,
            "pool": [
              "01",
              "02",
              "06",
              "09",
              "15",
              "23",
              "25",
              "44"
            ],
            "coveredWindows": 20
          },
          {
            "start": 101,
            "end": 140,
            "windowCount": 8,
            "pool": [
              "04",
              "06",
              "10",
              "23"
            ],
            "coveredWindows": 8
          }
        ]
      },
      "presetThreePhasePlan": {
        "phaseCount": 3,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 115,
            "windowCount": 23,
            "pool": [
              "02",
              "08",
              "13",
              "14",
              "23",
              "25",
              "38",
              "45"
            ],
            "coveredWindows": 23,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 116,
            "end": 230,
            "windowCount": 5,
            "pool": [
              "10",
              "14",
              "18",
              "22",
              "28",
              "29",
              "35",
              "38"
            ],
            "coveredWindows": 5,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 231,
            "end": 365,
            "windowCount": 0,
            "pool": [],
            "coveredWindows": 0,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          }
        ]
      },
      "walkForwardPlan": {
        "totalWindows": 26,
        "coveredWindows": 8,
        "missCount": 18,
        "hitRate": 30.77,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "basisStart": 1,
            "basisEnd": 5,
            "basisWindowCount": 1,
            "pool": [
              "01"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "basisStart": 1,
            "basisEnd": 10,
            "basisWindowCount": 2,
            "pool": [
              "01",
              "03"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "basisStart": 1,
            "basisEnd": 15,
            "basisWindowCount": 3,
            "pool": [
              "03",
              "32"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "basisStart": 1,
            "basisEnd": 20,
            "basisWindowCount": 4,
            "pool": [
              "15",
              "32"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "basisStart": 1,
            "basisEnd": 25,
            "basisWindowCount": 5,
            "pool": [
              "12",
              "15",
              "21"
            ],
            "hits": [
              "15"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 31,
            "end": 35,
            "basisStart": 1,
            "basisEnd": 30,
            "basisWindowCount": 6,
            "pool": [
              "12",
              "15",
              "21"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 36,
            "end": 40,
            "basisStart": 1,
            "basisEnd": 35,
            "basisWindowCount": 7,
            "pool": [
              "15",
              "21",
              "43"
            ],
            "hits": [
              "21"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 41,
            "end": 45,
            "basisStart": 1,
            "basisEnd": 40,
            "basisWindowCount": 8,
            "pool": [
              "01",
              "03",
              "05",
              "06",
              "12"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 46,
            "end": 50,
            "basisStart": 1,
            "basisEnd": 45,
            "basisWindowCount": 9,
            "pool": [
              "01",
              "03",
              "05",
              "06",
              "12",
              "25"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 51,
            "end": 55,
            "basisStart": 1,
            "basisEnd": 50,
            "basisWindowCount": 10,
            "pool": [
              "01",
              "03",
              "05",
              "06",
              "23",
              "25"
            ],
            "hits": [
              "05"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 56,
            "end": 60,
            "basisStart": 1,
            "basisEnd": 55,
            "basisWindowCount": 11,
            "pool": [
              "01",
              "03",
              "05",
              "06",
              "23",
              "25"
            ],
            "hits": [
              "01",
              "25"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 61,
            "end": 65,
            "basisStart": 1,
            "basisEnd": 60,
            "basisWindowCount": 12,
            "pool": [
              "01",
              "03",
              "05",
              "06",
              "23",
              "25"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 66,
            "end": 70,
            "basisStart": 1,
            "basisEnd": 65,
            "basisWindowCount": 13,
            "pool": [
              "01",
              "03",
              "06",
              "13",
              "23",
              "25"
            ],
            "hits": [
              "23"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 71,
            "end": 75,
            "basisStart": 1,
            "basisEnd": 70,
            "basisWindowCount": 14,
            "pool": [
              "01",
              "03",
              "06",
              "13",
              "23",
              "25"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 76,
            "end": 80,
            "basisStart": 1,
            "basisEnd": 75,
            "basisWindowCount": 15,
            "pool": [
              "01",
              "02",
              "03",
              "06",
              "13",
              "23",
              "25"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 81,
            "end": 85,
            "basisStart": 1,
            "basisEnd": 80,
            "basisWindowCount": 16,
            "pool": [
              "01",
              "02",
              "03",
              "13",
              "21",
              "23",
              "25"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 86,
            "end": 90,
            "basisStart": 1,
            "basisEnd": 85,
            "basisWindowCount": 17,
            "pool": [
              "01",
              "02",
              "03",
              "04",
              "13",
              "21",
              "23",
              "25"
            ],
            "hits": [
              "02"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 91,
            "end": 95,
            "basisStart": 1,
            "basisEnd": 90,
            "basisWindowCount": 18,
            "pool": [
              "01",
              "02",
              "04",
              "06",
              "15",
              "23",
              "25",
              "44"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 96,
            "end": 100,
            "basisStart": 1,
            "basisEnd": 95,
            "basisWindowCount": 19,
            "pool": [
              "01",
              "02",
              "06",
              "09",
              "15",
              "23",
              "25",
              "44"
            ],
            "hits": [
              "01"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 101,
            "end": 105,
            "basisStart": 1,
            "basisEnd": 100,
            "basisWindowCount": 20,
            "pool": [
              "01",
              "02",
              "06",
              "09",
              "15",
              "23",
              "25",
              "44"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 106,
            "end": 110,
            "basisStart": 1,
            "basisEnd": 105,
            "basisWindowCount": 21,
            "pool": [
              "01",
              "04",
              "08",
              "13",
              "17",
              "22",
              "38",
              "45"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 111,
            "end": 115,
            "basisStart": 1,
            "basisEnd": 110,
            "basisWindowCount": 22,
            "pool": [
              "01",
              "08",
              "13",
              "14",
              "17",
              "22",
              "38",
              "45"
            ],
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 121,
            "end": 125,
            "basisStart": 116,
            "basisEnd": 120,
            "basisWindowCount": 1,
            "pool": [
              "02"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 126,
            "end": 130,
            "basisStart": 116,
            "basisEnd": 125,
            "basisWindowCount": 2,
            "pool": [
              "02",
              "07"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 131,
            "end": 135,
            "basisStart": 116,
            "basisEnd": 130,
            "basisWindowCount": 3,
            "pool": [
              "02",
              "23"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 136,
            "end": 140,
            "basisStart": 116,
            "basisEnd": 135,
            "basisWindowCount": 4,
            "pool": [
              "02",
              "04",
              "23"
            ],
            "hits": [],
            "covered": false
          }
        ]
      },
      "crossYearWalkForwardPlan": {
        "totalWindows": 26,
        "coveredWindows": 17,
        "missCount": 9,
        "hitRate": 65.38,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "pool": [
              "01",
              "02",
              "03",
              "08",
              "14",
              "20",
              "39",
              "40"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 1,
              "currentBasisStart": 1,
              "currentBasisEnd": 5
            },
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "pool": [
              "01",
              "02",
              "03",
              "08",
              "14",
              "20",
              "39",
              "40"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 2,
              "currentBasisStart": 1,
              "currentBasisEnd": 10
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "pool": [
              "02",
              "03",
              "08",
              "12",
              "14",
              "20",
              "32",
              "39"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 3,
              "currentBasisStart": 1,
              "currentBasisEnd": 15
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "pool": [
              "02",
              "03",
              "08",
              "12",
              "14",
              "15",
              "20",
              "32"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 4,
              "currentBasisStart": 1,
              "currentBasisEnd": 20
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "pool": [
              "02",
              "03",
              "08",
              "12",
              "14",
              "15",
              "20",
              "21"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 5,
              "currentBasisStart": 1,
              "currentBasisEnd": 25
            },
            "hits": [
              "15"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 31,
            "end": 35,
            "pool": [
              "02",
              "03",
              "08",
              "12",
              "14",
              "15",
              "20",
              "21"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 6,
              "currentBasisStart": 1,
              "currentBasisEnd": 30
            },
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 36,
            "end": 40,
            "pool": [
              "02",
              "03",
              "08",
              "14",
              "15",
              "20",
              "21",
              "43"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 7,
              "currentBasisStart": 1,
              "currentBasisEnd": 35
            },
            "hits": [
              "03",
              "21"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 41,
            "end": 45,
            "pool": [
              "01",
              "02",
              "03",
              "06",
              "08",
              "12",
              "14",
              "20"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 8,
              "currentBasisStart": 1,
              "currentBasisEnd": 40
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 46,
            "end": 50,
            "pool": [
              "01",
              "02",
              "03",
              "06",
              "08",
              "12",
              "14",
              "20"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 9,
              "currentBasisStart": 1,
              "currentBasisEnd": 45
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 51,
            "end": 55,
            "pool": [
              "01",
              "02",
              "03",
              "06",
              "08",
              "14",
              "20",
              "23"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 10,
              "currentBasisStart": 1,
              "currentBasisEnd": 50
            },
            "hits": [
              "02"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 56,
            "end": 60,
            "pool": [
              "01",
              "02",
              "03",
              "06",
              "08",
              "14",
              "20",
              "23"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 11,
              "currentBasisStart": 1,
              "currentBasisEnd": 55
            },
            "hits": [
              "01",
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 61,
            "end": 65,
            "pool": [
              "01",
              "02",
              "03",
              "06",
              "08",
              "14",
              "20",
              "23"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 12,
              "currentBasisStart": 1,
              "currentBasisEnd": 60
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 66,
            "end": 70,
            "pool": [
              "01",
              "02",
              "03",
              "06",
              "08",
              "13",
              "14",
              "20"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 13,
              "currentBasisStart": 1,
              "currentBasisEnd": 65
            },
            "hits": [
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 71,
            "end": 75,
            "pool": [
              "01",
              "02",
              "03",
              "06",
              "08",
              "13",
              "14",
              "20"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 14,
              "currentBasisStart": 1,
              "currentBasisEnd": 70
            },
            "hits": [
              "02"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 76,
            "end": 80,
            "pool": [
              "01",
              "02",
              "03",
              "06",
              "08",
              "13",
              "14",
              "20"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 15,
              "currentBasisStart": 1,
              "currentBasisEnd": 75
            },
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 81,
            "end": 85,
            "pool": [
              "01",
              "02",
              "03",
              "08",
              "13",
              "14",
              "20",
              "21"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 16,
              "currentBasisStart": 1,
              "currentBasisEnd": 80
            },
            "hits": [
              "14",
              "20"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 86,
            "end": 90,
            "pool": [
              "02",
              "03",
              "04",
              "08",
              "13",
              "14",
              "20",
              "21"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 17,
              "currentBasisStart": 1,
              "currentBasisEnd": 85
            },
            "hits": [
              "02"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 91,
            "end": 95,
            "pool": [
              "02",
              "03",
              "04",
              "06",
              "08",
              "14",
              "20",
              "44"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 18,
              "currentBasisStart": 1,
              "currentBasisEnd": 90
            },
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 96,
            "end": 100,
            "pool": [
              "01",
              "02",
              "03",
              "06",
              "08",
              "14",
              "20",
              "44"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 19,
              "currentBasisStart": 1,
              "currentBasisEnd": 95
            },
            "hits": [
              "01"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 101,
            "end": 105,
            "pool": [
              "01",
              "02",
              "03",
              "06",
              "08",
              "14",
              "20",
              "44"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 20,
              "currentBasisStart": 1,
              "currentBasisEnd": 100
            },
            "hits": [
              "20"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 106,
            "end": 110,
            "pool": [
              "02",
              "03",
              "04",
              "08",
              "13",
              "14",
              "20",
              "45"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 21,
              "currentBasisStart": 1,
              "currentBasisEnd": 105
            },
            "hits": [
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 111,
            "end": 115,
            "pool": [
              "01",
              "02",
              "03",
              "08",
              "13",
              "14",
              "20",
              "45"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 22,
              "currentBasisStart": 1,
              "currentBasisEnd": 110
            },
            "hits": [
              "03",
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 121,
            "end": 125,
            "pool": [
              "01",
              "02",
              "05",
              "06",
              "08",
              "09",
              "20",
              "35"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 1,
              "currentBasisStart": 116,
              "currentBasisEnd": 120
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 126,
            "end": 130,
            "pool": [
              "01",
              "02",
              "05",
              "07",
              "08",
              "09",
              "20",
              "23"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 2,
              "currentBasisStart": 116,
              "currentBasisEnd": 125
            },
            "hits": [
              "01",
              "23"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 131,
            "end": 135,
            "pool": [
              "01",
              "02",
              "05",
              "08",
              "09",
              "20",
              "23",
              "35"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 3,
              "currentBasisStart": 116,
              "currentBasisEnd": 130
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 136,
            "end": 140,
            "pool": [
              "01",
              "02",
              "04",
              "05",
              "08",
              "09",
              "20",
              "23"
            ],
            "basis": {
              "historyYearCount": 2,
              "currentWindowCount": 4,
              "currentBasisStart": 116,
              "currentBasisEnd": 135
            },
            "hits": [],
            "covered": false
          }
        ]
      },
      "currentWindow": {
        "start": 141,
        "end": 145,
        "count": 0,
        "expected": 5,
        "basisStart": null,
        "basisEnd": null,
        "basisWindowCount": 0,
        "pool": [
          "04",
          "06",
          "10",
          "23"
        ],
        "crossYearPool": {
          "phase": {
            "start": 116,
            "end": 230
          },
          "pool": [
            "10",
            "14",
            "18",
            "22",
            "28",
            "29",
            "35",
            "38"
          ],
          "basis": {
            "historyYearCount": 2,
            "currentWindowCount": 5,
            "currentBasisStart": 116,
            "currentBasisEnd": 140
          }
        },
        "recommendedPool": [
          "04",
          "06",
          "10",
          "23"
        ],
        "recommendationMode": "same-year-stage",
        "comparePools": {
          "sameYearOnly": [
            "04",
            "06",
            "23"
          ],
          "crossYearOnly": [
            "14",
            "18",
            "22",
            "28",
            "29",
            "35",
            "38"
          ],
          "intersection": [
            "10"
          ]
        },
        "tracking": {
          "status": "watch-current-window",
          "rule": "fixed-8-same-year-stage",
          "noChangeBeforeWindowEnd": true,
          "recalcWhen": "completed-window-miss",
          "stageDecayWhen": "two-completed-window-misses",
          "completedMissStreak": 0
        },
        "hits": [],
        "covered": false,
        "remainingDraws": 5,
        "nextAction": "watch-current-window",
        "switchSignal": "no-current-draws"
      }
    },
    {
      "source": "hk",
      "year": "2024",
      "mode": "rolling-contiguous",
      "poolSize": 8,
      "pool": [
        "01",
        "02",
        "09",
        "13",
        "21",
        "23",
        "28",
        "45"
      ],
      "totalWindows": 136,
      "coveredWindows": 130,
      "missCount": 6,
      "hitRate": 95.59,
      "fullCovered": false,
      "missWindows": [
        {
          "start": 9,
          "end": 13,
          "nums": [
            "12",
            "15",
            "19",
            "32",
            "43"
          ]
        },
        {
          "start": 17,
          "end": 21,
          "nums": [
            "05",
            "06",
            "15",
            "24",
            "37"
          ]
        },
        {
          "start": 39,
          "end": 43,
          "nums": [
            "03",
            "25",
            "27",
            "47",
            "49"
          ]
        },
        {
          "start": 84,
          "end": 88,
          "nums": [
            "20",
            "26",
            "38",
            "40",
            "49"
          ]
        },
        {
          "start": 106,
          "end": 110,
          "nums": [
            "06",
            "14",
            "19",
            "25",
            "41"
          ]
        },
        {
          "start": 131,
          "end": 135,
          "nums": [
            "04",
            "22",
            "38"
          ]
        }
      ],
      "phasePlan": null,
      "presetThreePhasePlan": null,
      "walkForwardPlan": null,
      "crossYearWalkForwardPlan": null,
      "currentWindow": null
    },
    {
      "source": "hk",
      "year": "2025",
      "mode": "fixed-block",
      "poolSize": 8,
      "pool": [
        "02",
        "04",
        "08",
        "26",
        "30",
        "32",
        "39",
        "43"
      ],
      "totalWindows": 26,
      "coveredWindows": 26,
      "missCount": 0,
      "hitRate": 100,
      "fullCovered": true,
      "missWindows": [],
      "phasePlan": {
        "phaseCount": 1,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 130,
            "windowCount": 26,
            "pool": [
              "04",
              "08",
              "11",
              "15",
              "20",
              "26",
              "32",
              "39"
            ],
            "coveredWindows": 26
          }
        ]
      },
      "presetThreePhasePlan": {
        "phaseCount": 3,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 115,
            "windowCount": 23,
            "pool": [
              "02",
              "13",
              "30",
              "32",
              "33",
              "39",
              "42",
              "43"
            ],
            "coveredWindows": 23,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 116,
            "end": 230,
            "windowCount": 3,
            "pool": [
              "01",
              "07",
              "08",
              "15",
              "25",
              "39",
              "43",
              "49"
            ],
            "coveredWindows": 3,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 231,
            "end": 365,
            "windowCount": 0,
            "pool": [],
            "coveredWindows": 0,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          }
        ]
      },
      "walkForwardPlan": {
        "totalWindows": 24,
        "coveredWindows": 9,
        "missCount": 15,
        "hitRate": 37.5,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "basisStart": 1,
            "basisEnd": 5,
            "basisWindowCount": 1,
            "pool": [
              "02"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "basisStart": 1,
            "basisEnd": 10,
            "basisWindowCount": 2,
            "pool": [
              "02",
              "08"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "basisStart": 1,
            "basisEnd": 15,
            "basisWindowCount": 3,
            "pool": [
              "02",
              "39"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "basisStart": 1,
            "basisEnd": 20,
            "basisWindowCount": 4,
            "pool": [
              "02",
              "08",
              "23"
            ],
            "hits": [
              "23"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "basisStart": 1,
            "basisEnd": 25,
            "basisWindowCount": 5,
            "pool": [
              "02",
              "08",
              "23"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 31,
            "end": 35,
            "basisStart": 1,
            "basisEnd": 30,
            "basisWindowCount": 6,
            "pool": [
              "02",
              "23",
              "39"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 36,
            "end": 40,
            "basisStart": 1,
            "basisEnd": 35,
            "basisWindowCount": 7,
            "pool": [
              "02",
              "15",
              "23",
              "39"
            ],
            "hits": [
              "02"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 41,
            "end": 45,
            "basisStart": 1,
            "basisEnd": 40,
            "basisWindowCount": 8,
            "pool": [
              "02",
              "15",
              "23",
              "39"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 46,
            "end": 50,
            "basisStart": 1,
            "basisEnd": 45,
            "basisWindowCount": 9,
            "pool": [
              "02",
              "08",
              "14",
              "15",
              "23"
            ],
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 51,
            "end": 55,
            "basisStart": 1,
            "basisEnd": 50,
            "basisWindowCount": 10,
            "pool": [
              "02",
              "08",
              "14",
              "15",
              "23"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 56,
            "end": 60,
            "basisStart": 1,
            "basisEnd": 55,
            "basisWindowCount": 11,
            "pool": [
              "08",
              "14",
              "15",
              "16",
              "23"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 61,
            "end": 65,
            "basisStart": 1,
            "basisEnd": 60,
            "basisWindowCount": 12,
            "pool": [
              "08",
              "14",
              "15",
              "16",
              "17",
              "23"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 66,
            "end": 70,
            "basisStart": 1,
            "basisEnd": 65,
            "basisWindowCount": 13,
            "pool": [
              "08",
              "13",
              "14",
              "15",
              "16",
              "17",
              "23"
            ],
            "hits": [
              "13"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 71,
            "end": 75,
            "basisStart": 1,
            "basisEnd": 70,
            "basisWindowCount": 14,
            "pool": [
              "08",
              "13",
              "14",
              "15",
              "16",
              "17",
              "23"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 76,
            "end": 80,
            "basisStart": 1,
            "basisEnd": 75,
            "basisWindowCount": 15,
            "pool": [
              "08",
              "13",
              "14",
              "16",
              "17",
              "23",
              "34"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 81,
            "end": 85,
            "basisStart": 1,
            "basisEnd": 80,
            "basisWindowCount": 16,
            "pool": [
              "02",
              "04",
              "08",
              "13",
              "17",
              "32",
              "34"
            ],
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 86,
            "end": 90,
            "basisStart": 1,
            "basisEnd": 85,
            "basisWindowCount": 17,
            "pool": [
              "02",
              "04",
              "08",
              "13",
              "17",
              "32",
              "34"
            ],
            "hits": [
              "13"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 91,
            "end": 95,
            "basisStart": 1,
            "basisEnd": 90,
            "basisWindowCount": 18,
            "pool": [
              "02",
              "04",
              "08",
              "13",
              "17",
              "32",
              "34"
            ],
            "hits": [
              "02",
              "32"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 96,
            "end": 100,
            "basisStart": 1,
            "basisEnd": 95,
            "basisWindowCount": 19,
            "pool": [
              "02",
              "04",
              "08",
              "13",
              "17",
              "32",
              "34"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 101,
            "end": 105,
            "basisStart": 1,
            "basisEnd": 100,
            "basisWindowCount": 20,
            "pool": [
              "04",
              "08",
              "11",
              "13",
              "17",
              "32",
              "34"
            ],
            "hits": [
              "32"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 106,
            "end": 110,
            "basisStart": 1,
            "basisEnd": 105,
            "basisWindowCount": 21,
            "pool": [
              "04",
              "08",
              "11",
              "13",
              "17",
              "32",
              "34"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 111,
            "end": 115,
            "basisStart": 1,
            "basisEnd": 110,
            "basisWindowCount": 22,
            "pool": [
              "01",
              "08",
              "11",
              "13",
              "32",
              "33",
              "34"
            ],
            "hits": [
              "01",
              "13"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 121,
            "end": 125,
            "basisStart": 116,
            "basisEnd": 120,
            "basisWindowCount": 1,
            "pool": [
              "04"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 126,
            "end": 130,
            "basisStart": 116,
            "basisEnd": 125,
            "basisWindowCount": 2,
            "pool": [
              "04",
              "05"
            ],
            "hits": [],
            "covered": false
          }
        ]
      },
      "crossYearWalkForwardPlan": {
        "totalWindows": 24,
        "coveredWindows": 15,
        "missCount": 9,
        "hitRate": 62.5,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "pool": [
              "02",
              "03",
              "06",
              "08",
              "14",
              "20",
              "27",
              "44"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 1,
              "currentBasisStart": 1,
              "currentBasisEnd": 5
            },
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "pool": [
              "02",
              "03",
              "06",
              "08",
              "14",
              "20",
              "27",
              "44"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 2,
              "currentBasisStart": 1,
              "currentBasisEnd": 10
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "pool": [
              "02",
              "03",
              "06",
              "08",
              "14",
              "20",
              "39",
              "44"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 3,
              "currentBasisStart": 1,
              "currentBasisEnd": 15
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "pool": [
              "02",
              "03",
              "06",
              "08",
              "14",
              "20",
              "23",
              "44"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 4,
              "currentBasisStart": 1,
              "currentBasisEnd": 20
            },
            "hits": [
              "23"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "pool": [
              "02",
              "03",
              "06",
              "08",
              "14",
              "20",
              "23",
              "44"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 5,
              "currentBasisStart": 1,
              "currentBasisEnd": 25
            },
            "hits": [
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 31,
            "end": 35,
            "pool": [
              "02",
              "03",
              "06",
              "08",
              "14",
              "23",
              "39",
              "44"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 6,
              "currentBasisStart": 1,
              "currentBasisEnd": 30
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 36,
            "end": 40,
            "pool": [
              "02",
              "03",
              "08",
              "14",
              "15",
              "23",
              "39",
              "44"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 7,
              "currentBasisStart": 1,
              "currentBasisEnd": 35
            },
            "hits": [
              "02",
              "08",
              "44"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 41,
            "end": 45,
            "pool": [
              "02",
              "03",
              "08",
              "14",
              "15",
              "23",
              "39",
              "44"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 8,
              "currentBasisStart": 1,
              "currentBasisEnd": 40
            },
            "hits": [
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 46,
            "end": 50,
            "pool": [
              "02",
              "03",
              "06",
              "08",
              "14",
              "15",
              "23",
              "44"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 9,
              "currentBasisStart": 1,
              "currentBasisEnd": 45
            },
            "hits": [
              "08",
              "44"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 51,
            "end": 55,
            "pool": [
              "02",
              "03",
              "06",
              "08",
              "14",
              "15",
              "23",
              "44"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 10,
              "currentBasisStart": 1,
              "currentBasisEnd": 50
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 56,
            "end": 60,
            "pool": [
              "02",
              "03",
              "08",
              "14",
              "15",
              "16",
              "23",
              "44"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 11,
              "currentBasisStart": 1,
              "currentBasisEnd": 55
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 61,
            "end": 65,
            "pool": [
              "02",
              "03",
              "08",
              "14",
              "15",
              "16",
              "23",
              "44"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 12,
              "currentBasisStart": 1,
              "currentBasisEnd": 60
            },
            "hits": [
              "03"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 66,
            "end": 70,
            "pool": [
              "02",
              "08",
              "13",
              "14",
              "15",
              "16",
              "23",
              "44"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 13,
              "currentBasisStart": 1,
              "currentBasisEnd": 65
            },
            "hits": [
              "13"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 71,
            "end": 75,
            "pool": [
              "02",
              "08",
              "13",
              "14",
              "15",
              "16",
              "23",
              "44"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 14,
              "currentBasisStart": 1,
              "currentBasisEnd": 70
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 76,
            "end": 80,
            "pool": [
              "02",
              "03",
              "08",
              "13",
              "14",
              "16",
              "23",
              "44"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 15,
              "currentBasisStart": 1,
              "currentBasisEnd": 75
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 81,
            "end": 85,
            "pool": [
              "02",
              "03",
              "04",
              "06",
              "08",
              "13",
              "14",
              "44"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 16,
              "currentBasisStart": 1,
              "currentBasisEnd": 80
            },
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 86,
            "end": 90,
            "pool": [
              "02",
              "03",
              "04",
              "06",
              "08",
              "13",
              "14",
              "44"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 17,
              "currentBasisStart": 1,
              "currentBasisEnd": 85
            },
            "hits": [
              "13"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 91,
            "end": 95,
            "pool": [
              "02",
              "03",
              "04",
              "08",
              "13",
              "14",
              "20",
              "44"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 18,
              "currentBasisStart": 1,
              "currentBasisEnd": 90
            },
            "hits": [
              "02",
              "03",
              "14"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 96,
            "end": 100,
            "pool": [
              "02",
              "03",
              "04",
              "06",
              "08",
              "13",
              "14",
              "44"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 19,
              "currentBasisStart": 1,
              "currentBasisEnd": 95
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 101,
            "end": 105,
            "pool": [
              "02",
              "03",
              "04",
              "06",
              "08",
              "13",
              "14",
              "44"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 20,
              "currentBasisStart": 1,
              "currentBasisEnd": 100
            },
            "hits": [
              "44"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 106,
            "end": 110,
            "pool": [
              "02",
              "03",
              "04",
              "06",
              "08",
              "13",
              "14",
              "44"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 21,
              "currentBasisStart": 1,
              "currentBasisEnd": 105
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 111,
            "end": 115,
            "pool": [
              "01",
              "02",
              "03",
              "08",
              "13",
              "14",
              "20",
              "44"
            ],
            "basis": {
              "historyYearCount": 5,
              "currentWindowCount": 22,
              "currentBasisStart": 1,
              "currentBasisEnd": 110
            },
            "hits": [
              "01",
              "02",
              "13"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 121,
            "end": 125,
            "pool": [
              "01",
              "02",
              "04",
              "05",
              "08",
              "09",
              "20",
              "23"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 1,
              "currentBasisStart": 116,
              "currentBasisEnd": 120
            },
            "hits": [
              "05",
              "08",
              "23"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 126,
            "end": 130,
            "pool": [
              "01",
              "02",
              "04",
              "05",
              "08",
              "09",
              "20",
              "23"
            ],
            "basis": {
              "historyYearCount": 3,
              "currentWindowCount": 2,
              "currentBasisStart": 116,
              "currentBasisEnd": 125
            },
            "hits": [
              "01"
            ],
            "covered": true
          }
        ]
      },
      "currentWindow": {
        "start": 131,
        "end": 135,
        "count": 4,
        "expected": 5,
        "basisStart": null,
        "basisEnd": null,
        "basisWindowCount": 0,
        "pool": [
          "04",
          "08",
          "11",
          "15",
          "20",
          "26",
          "32",
          "39"
        ],
        "crossYearPool": {
          "phase": {
            "start": 116,
            "end": 230
          },
          "pool": [
            "01",
            "07",
            "08",
            "15",
            "25",
            "28",
            "39",
            "43"
          ],
          "basis": {
            "historyYearCount": 3,
            "currentWindowCount": 3,
            "currentBasisStart": 116,
            "currentBasisEnd": 130
          }
        },
        "recommendedPool": [
          "04",
          "08",
          "11",
          "15",
          "20",
          "26",
          "32",
          "39"
        ],
        "recommendationMode": "same-year-stage",
        "comparePools": {
          "sameYearOnly": [
            "04",
            "11",
            "20",
            "26",
            "32"
          ],
          "crossYearOnly": [
            "01",
            "07",
            "25",
            "28",
            "43"
          ],
          "intersection": [
            "08",
            "15",
            "39"
          ]
        },
        "tracking": {
          "status": "continue-current-stage",
          "rule": "fixed-8-same-year-stage",
          "noChangeBeforeWindowEnd": true,
          "recalcWhen": "completed-window-miss",
          "stageDecayWhen": "two-completed-window-misses",
          "completedMissStreak": 0
        },
        "hits": [
          {
            "issue": 131,
            "num": "11"
          }
        ],
        "covered": true,
        "remainingDraws": 1,
        "nextAction": "continue-current-stage",
        "switchSignal": "current-window-covered"
      }
    },
    {
      "source": "hk",
      "year": "2025",
      "mode": "rolling-contiguous",
      "poolSize": 8,
      "pool": [
        "02",
        "15",
        "24",
        "26",
        "30",
        "32",
        "33",
        "39"
      ],
      "totalWindows": 130,
      "coveredWindows": 121,
      "missCount": 9,
      "hitRate": 93.08,
      "fullCovered": false,
      "missWindows": [
        {
          "start": 22,
          "end": 26,
          "nums": [
            "01",
            "04",
            "09",
            "23",
            "45"
          ]
        },
        {
          "start": 23,
          "end": 27,
          "nums": [
            "01",
            "04",
            "23",
            "45"
          ]
        },
        {
          "start": 24,
          "end": 28,
          "nums": [
            "04",
            "13",
            "23",
            "45"
          ]
        },
        {
          "start": 25,
          "end": 29,
          "nums": [
            "04",
            "13",
            "14",
            "45"
          ]
        },
        {
          "start": 35,
          "end": 39,
          "nums": [
            "08",
            "21",
            "44",
            "46",
            "49"
          ]
        },
        {
          "start": 46,
          "end": 50,
          "nums": [
            "08",
            "28",
            "42",
            "44",
            "47"
          ]
        },
        {
          "start": 53,
          "end": 57,
          "nums": [
            "09",
            "16",
            "18",
            "46",
            "48"
          ]
        },
        {
          "start": 54,
          "end": 58,
          "nums": [
            "09",
            "16",
            "17",
            "18",
            "48"
          ]
        },
        {
          "start": 73,
          "end": 77,
          "nums": [
            "05",
            "34",
            "36",
            "38",
            "41"
          ]
        }
      ],
      "phasePlan": null,
      "presetThreePhasePlan": null,
      "walkForwardPlan": null,
      "crossYearWalkForwardPlan": null,
      "currentWindow": null
    },
    {
      "source": "hk",
      "year": "2026",
      "mode": "fixed-block",
      "poolSize": 8,
      "pool": [
        "08",
        "11",
        "13",
        "19",
        "20",
        "34",
        "43",
        "46"
      ],
      "totalWindows": 27,
      "coveredWindows": 27,
      "missCount": 0,
      "hitRate": 100,
      "fullCovered": true,
      "missWindows": [],
      "phasePlan": {
        "phaseCount": 1,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 135,
            "windowCount": 27,
            "pool": [
              "02",
              "03",
              "07",
              "08",
              "11",
              "13",
              "20",
              "27"
            ],
            "coveredWindows": 27
          }
        ]
      },
      "presetThreePhasePlan": {
        "phaseCount": 3,
        "fullCovered": true,
        "phases": [
          {
            "start": 1,
            "end": 115,
            "windowCount": 23,
            "pool": [
              "08",
              "19",
              "20",
              "27",
              "28",
              "34",
              "46",
              "49"
            ],
            "coveredWindows": 23,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 116,
            "end": 230,
            "windowCount": 4,
            "pool": [
              "11",
              "15",
              "17",
              "29",
              "43",
              "44",
              "46",
              "48"
            ],
            "coveredWindows": 4,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          },
          {
            "start": 231,
            "end": 365,
            "windowCount": 0,
            "pool": [],
            "coveredWindows": 0,
            "missCount": 0,
            "fullCovered": true,
            "missWindows": []
          }
        ]
      },
      "walkForwardPlan": {
        "totalWindows": 25,
        "coveredWindows": 10,
        "missCount": 15,
        "hitRate": 40,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "basisStart": 1,
            "basisEnd": 5,
            "basisWindowCount": 1,
            "pool": [
              "01"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "basisStart": 1,
            "basisEnd": 10,
            "basisWindowCount": 2,
            "pool": [
              "27"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "basisStart": 1,
            "basisEnd": 15,
            "basisWindowCount": 3,
            "pool": [
              "05",
              "27"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "basisStart": 1,
            "basisEnd": 20,
            "basisWindowCount": 4,
            "pool": [
              "04",
              "05",
              "27"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "basisStart": 1,
            "basisEnd": 25,
            "basisWindowCount": 5,
            "pool": [
              "04",
              "11",
              "27"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 31,
            "end": 35,
            "basisStart": 1,
            "basisEnd": 30,
            "basisWindowCount": 6,
            "pool": [
              "04",
              "11",
              "13",
              "27"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 36,
            "end": 40,
            "basisStart": 1,
            "basisEnd": 35,
            "basisWindowCount": 7,
            "pool": [
              "03",
              "04",
              "11",
              "13",
              "27"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 41,
            "end": 45,
            "basisStart": 1,
            "basisEnd": 40,
            "basisWindowCount": 8,
            "pool": [
              "03",
              "11",
              "13",
              "27",
              "40"
            ],
            "hits": [
              "40"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 46,
            "end": 50,
            "basisStart": 1,
            "basisEnd": 45,
            "basisWindowCount": 9,
            "pool": [
              "03",
              "05",
              "27",
              "34",
              "40"
            ],
            "hits": [
              "40"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 51,
            "end": 55,
            "basisStart": 1,
            "basisEnd": 50,
            "basisWindowCount": 10,
            "pool": [
              "03",
              "11",
              "13",
              "27",
              "40"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 56,
            "end": 60,
            "basisStart": 1,
            "basisEnd": 55,
            "basisWindowCount": 11,
            "pool": [
              "11",
              "13",
              "19",
              "27",
              "40"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 61,
            "end": 65,
            "basisStart": 1,
            "basisEnd": 60,
            "basisWindowCount": 12,
            "pool": [
              "19",
              "27",
              "34",
              "40",
              "42"
            ],
            "hits": [
              "27"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 66,
            "end": 70,
            "basisStart": 1,
            "basisEnd": 65,
            "basisWindowCount": 13,
            "pool": [
              "11",
              "13",
              "19",
              "20",
              "27",
              "40"
            ],
            "hits": [
              "13"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 71,
            "end": 75,
            "basisStart": 1,
            "basisEnd": 70,
            "basisWindowCount": 14,
            "pool": [
              "11",
              "13",
              "19",
              "20",
              "40",
              "46"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 76,
            "end": 80,
            "basisStart": 1,
            "basisEnd": 75,
            "basisWindowCount": 15,
            "pool": [
              "11",
              "13",
              "19",
              "20",
              "27",
              "40"
            ],
            "hits": [
              "11",
              "27"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 81,
            "end": 85,
            "basisStart": 1,
            "basisEnd": 80,
            "basisWindowCount": 16,
            "pool": [
              "11",
              "13",
              "19",
              "20",
              "27",
              "40"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 86,
            "end": 90,
            "basisStart": 1,
            "basisEnd": 85,
            "basisWindowCount": 17,
            "pool": [
              "10",
              "19",
              "27",
              "34",
              "40",
              "42"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 91,
            "end": 95,
            "basisStart": 1,
            "basisEnd": 90,
            "basisWindowCount": 18,
            "pool": [
              "13",
              "19",
              "27",
              "34",
              "40",
              "42"
            ],
            "hits": [
              "34",
              "42"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 96,
            "end": 100,
            "basisStart": 1,
            "basisEnd": 95,
            "basisWindowCount": 19,
            "pool": [
              "13",
              "19",
              "27",
              "34",
              "40",
              "42"
            ],
            "hits": [
              "19",
              "34"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 101,
            "end": 105,
            "basisStart": 1,
            "basisEnd": 100,
            "basisWindowCount": 20,
            "pool": [
              "13",
              "19",
              "27",
              "34",
              "40",
              "42"
            ],
            "hits": [
              "19"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 106,
            "end": 110,
            "basisStart": 1,
            "basisEnd": 105,
            "basisWindowCount": 21,
            "pool": [
              "03",
              "08",
              "10",
              "27",
              "34",
              "42",
              "49"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 111,
            "end": 115,
            "basisStart": 1,
            "basisEnd": 110,
            "basisWindowCount": 22,
            "pool": [
              "02",
              "03",
              "05",
              "08",
              "13",
              "20",
              "27",
              "34"
            ],
            "hits": [
              "05",
              "20"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 121,
            "end": 125,
            "basisStart": 116,
            "basisEnd": 120,
            "basisWindowCount": 1,
            "pool": [
              "08"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 126,
            "end": 130,
            "basisStart": 116,
            "basisEnd": 125,
            "basisWindowCount": 2,
            "pool": [
              "13"
            ],
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 131,
            "end": 135,
            "basisStart": 116,
            "basisEnd": 130,
            "basisWindowCount": 3,
            "pool": [
              "11",
              "13"
            ],
            "hits": [
              "11",
              "13"
            ],
            "covered": true
          }
        ]
      },
      "crossYearWalkForwardPlan": {
        "totalWindows": 25,
        "coveredWindows": 15,
        "missCount": 10,
        "hitRate": 60,
        "evaluations": [
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 6,
            "end": 10,
            "pool": [
              "01",
              "02",
              "03",
              "08",
              "13",
              "14",
              "20",
              "44"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 1,
              "currentBasisStart": 1,
              "currentBasisEnd": 5
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 11,
            "end": 15,
            "pool": [
              "01",
              "02",
              "03",
              "08",
              "13",
              "14",
              "27",
              "44"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 2,
              "currentBasisStart": 1,
              "currentBasisEnd": 10
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 16,
            "end": 20,
            "pool": [
              "01",
              "02",
              "03",
              "08",
              "13",
              "14",
              "27",
              "44"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 3,
              "currentBasisStart": 1,
              "currentBasisEnd": 15
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 21,
            "end": 25,
            "pool": [
              "01",
              "02",
              "03",
              "04",
              "08",
              "13",
              "20",
              "27"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 4,
              "currentBasisStart": 1,
              "currentBasisEnd": 20
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 26,
            "end": 30,
            "pool": [
              "01",
              "02",
              "04",
              "08",
              "11",
              "13",
              "20",
              "27"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 5,
              "currentBasisStart": 1,
              "currentBasisEnd": 25
            },
            "hits": [
              "13"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 31,
            "end": 35,
            "pool": [
              "01",
              "02",
              "04",
              "08",
              "11",
              "13",
              "20",
              "27"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 6,
              "currentBasisStart": 1,
              "currentBasisEnd": 30
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 36,
            "end": 40,
            "pool": [
              "02",
              "03",
              "04",
              "08",
              "11",
              "13",
              "27",
              "44"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 7,
              "currentBasisStart": 1,
              "currentBasisEnd": 35
            },
            "hits": [
              "02"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 41,
            "end": 45,
            "pool": [
              "02",
              "03",
              "08",
              "11",
              "13",
              "27",
              "40",
              "44"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 8,
              "currentBasisStart": 1,
              "currentBasisEnd": 40
            },
            "hits": [
              "08",
              "40"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 46,
            "end": 50,
            "pool": [
              "02",
              "03",
              "08",
              "13",
              "27",
              "34",
              "40",
              "44"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 9,
              "currentBasisStart": 1,
              "currentBasisEnd": 45
            },
            "hits": [
              "08",
              "40"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 51,
            "end": 55,
            "pool": [
              "02",
              "03",
              "08",
              "11",
              "13",
              "27",
              "40",
              "44"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 10,
              "currentBasisStart": 1,
              "currentBasisEnd": 50
            },
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 56,
            "end": 60,
            "pool": [
              "02",
              "03",
              "08",
              "11",
              "13",
              "27",
              "40",
              "44"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 11,
              "currentBasisStart": 1,
              "currentBasisEnd": 55
            },
            "hits": [
              "44"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 61,
            "end": 65,
            "pool": [
              "02",
              "08",
              "13",
              "27",
              "34",
              "40",
              "42",
              "44"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 12,
              "currentBasisStart": 1,
              "currentBasisEnd": 60
            },
            "hits": [
              "27"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 66,
            "end": 70,
            "pool": [
              "02",
              "08",
              "11",
              "13",
              "20",
              "27",
              "40",
              "44"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 13,
              "currentBasisStart": 1,
              "currentBasisEnd": 65
            },
            "hits": [
              "13"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 71,
            "end": 75,
            "pool": [
              "02",
              "08",
              "11",
              "13",
              "20",
              "40",
              "44",
              "46"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 14,
              "currentBasisStart": 1,
              "currentBasisEnd": 70
            },
            "hits": [
              "44"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 76,
            "end": 80,
            "pool": [
              "02",
              "08",
              "11",
              "13",
              "20",
              "27",
              "40",
              "44"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 15,
              "currentBasisStart": 1,
              "currentBasisEnd": 75
            },
            "hits": [
              "08",
              "11",
              "27"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 81,
            "end": 85,
            "pool": [
              "02",
              "08",
              "11",
              "13",
              "20",
              "27",
              "40",
              "44"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 16,
              "currentBasisStart": 1,
              "currentBasisEnd": 80
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 86,
            "end": 90,
            "pool": [
              "02",
              "08",
              "10",
              "27",
              "34",
              "40",
              "42",
              "44"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 17,
              "currentBasisStart": 1,
              "currentBasisEnd": 85
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 91,
            "end": 95,
            "pool": [
              "02",
              "08",
              "13",
              "27",
              "34",
              "40",
              "42",
              "44"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 18,
              "currentBasisStart": 1,
              "currentBasisEnd": 90
            },
            "hits": [
              "34",
              "42"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 96,
            "end": 100,
            "pool": [
              "02",
              "08",
              "13",
              "27",
              "34",
              "40",
              "42",
              "44"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 19,
              "currentBasisStart": 1,
              "currentBasisEnd": 95
            },
            "hits": [
              "34"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 101,
            "end": 105,
            "pool": [
              "02",
              "08",
              "13",
              "27",
              "34",
              "40",
              "42",
              "44"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 20,
              "currentBasisStart": 1,
              "currentBasisEnd": 100
            },
            "hits": [
              "08"
            ],
            "covered": true
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 106,
            "end": 110,
            "pool": [
              "02",
              "03",
              "08",
              "10",
              "13",
              "27",
              "34",
              "42"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 21,
              "currentBasisStart": 1,
              "currentBasisEnd": 105
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 1,
            "phaseEnd": 115,
            "start": 111,
            "end": 115,
            "pool": [
              "02",
              "03",
              "08",
              "13",
              "20",
              "27",
              "34",
              "44"
            ],
            "basis": {
              "historyYearCount": 6,
              "currentWindowCount": 22,
              "currentBasisStart": 1,
              "currentBasisEnd": 110
            },
            "hits": [
              "20"
            ],
            "covered": true
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 121,
            "end": 125,
            "pool": [
              "01",
              "02",
              "04",
              "05",
              "08",
              "20",
              "23",
              "24"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 1,
              "currentBasisStart": 116,
              "currentBasisEnd": 120
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 126,
            "end": 130,
            "pool": [
              "01",
              "04",
              "05",
              "08",
              "13",
              "20",
              "23",
              "24"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 2,
              "currentBasisStart": 116,
              "currentBasisEnd": 125
            },
            "hits": [],
            "covered": false
          },
          {
            "phaseStart": 116,
            "phaseEnd": 230,
            "start": 131,
            "end": 135,
            "pool": [
              "01",
              "04",
              "05",
              "08",
              "11",
              "13",
              "23",
              "24"
            ],
            "basis": {
              "historyYearCount": 4,
              "currentWindowCount": 3,
              "currentBasisStart": 116,
              "currentBasisEnd": 130
            },
            "hits": [
              "11",
              "13"
            ],
            "covered": true
          }
        ]
      },
      "currentWindow": {
        "start": 136,
        "end": 140,
        "count": 2,
        "expected": 5,
        "basisStart": null,
        "basisEnd": null,
        "basisWindowCount": 0,
        "pool": [
          "02",
          "03",
          "07",
          "08",
          "11",
          "13",
          "20",
          "27"
        ],
        "crossYearPool": {
          "phase": {
            "start": 116,
            "end": 230
          },
          "pool": [
            "08",
            "11",
            "15",
            "28",
            "29",
            "43",
            "46",
            "48"
          ],
          "basis": {
            "historyYearCount": 4,
            "currentWindowCount": 4,
            "currentBasisStart": 116,
            "currentBasisEnd": 135
          }
        },
        "recommendedPool": [
          "02",
          "03",
          "07",
          "08",
          "11",
          "13",
          "20",
          "27"
        ],
        "recommendationMode": "same-year-stage",
        "comparePools": {
          "sameYearOnly": [
            "02",
            "03",
            "07",
            "13",
            "20",
            "27"
          ],
          "crossYearOnly": [
            "15",
            "28",
            "29",
            "43",
            "46",
            "48"
          ],
          "intersection": [
            "08",
            "11"
          ]
        },
        "tracking": {
          "status": "continue-current-stage",
          "rule": "fixed-8-same-year-stage",
          "noChangeBeforeWindowEnd": true,
          "recalcWhen": "completed-window-miss",
          "stageDecayWhen": "two-completed-window-misses",
          "completedMissStreak": 0
        },
        "hits": [
          {
            "issue": 137,
            "num": "11"
          }
        ],
        "covered": true,
        "remainingDraws": 3,
        "nextAction": "continue-current-stage",
        "switchSignal": "current-window-covered"
      }
    },
    {
      "source": "hk",
      "year": "2026",
      "mode": "rolling-contiguous",
      "poolSize": 8,
      "pool": [
        "03",
        "08",
        "13",
        "20",
        "28",
        "34",
        "46",
        "49"
      ],
      "totalWindows": 133,
      "coveredWindows": 130,
      "missCount": 3,
      "hitRate": 97.74,
      "fullCovered": false,
      "missWindows": [
        {
          "start": 8,
          "end": 12,
          "nums": [
            "11",
            "15",
            "27",
            "45"
          ]
        },
        {
          "start": 17,
          "end": 21,
          "nums": [
            "04",
            "10",
            "12",
            "33",
            "40"
          ]
        },
        {
          "start": 133,
          "end": 137,
          "nums": [
            "11",
            "15",
            "17",
            "39",
            "43"
          ]
        }
      ],
      "phasePlan": null,
      "presetThreePhasePlan": null,
      "walkForwardPlan": null,
      "crossYearWalkForwardPlan": null,
      "currentWindow": null
    }
  ]
};
