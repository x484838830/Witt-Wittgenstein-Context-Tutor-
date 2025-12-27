
import { Scenario } from '../types';

export const scenarios: Scenario[] = [
  {
    id: "npc_fake_prosecutor_lv1",
    title: "Lv.1 假檢警：權威與緊迫",
    difficulty: "Lv.1",
    learning_objectives: [
      "識別「權威偽裝」的語言規則",
      "在「緊迫時間」壓力下啟動查證程序",
      "破解「偵查不公開」的隔離話術"
    ],
    scene_setup: {
      environment: "深色科技網格元宇宙場景",
      ui_style: "玻璃卡片＋青綠微光＋側邊輔助面板",
      safety_disclaimer: "本情境改編自公開案例，用於反詐教育；請勿作為任何不當用途。"
    },
    dialogue_turns: [
      {
        turn_id: 1,
        npc_line: "（嚴肅語氣）請問是陳ＯＯ小姐嗎？我是臺北地檢署檢察官李文傑。我們現在懷疑妳的帳戶涉及一宗大型洗錢案。",
        narrator_line: "（心裡一驚）地檢署？洗錢？我只是普通上班族，怎麼可能...",
        user_choices: [
          { 
            choice_id: "A", 
            text: "怎麼可能！你們是不是搞錯了？", 
            type: "neutral",
            responseType: "emotion",
            feedback: {
              risk_delta: 5,
              wittgenstein_hint: "你用情緒回應了他的權威，這讓他有機可趁，繼續定義你的『嫌疑』。",
              signals_added: ["權威壓迫"]
            }
          },
          { 
            choice_id: "B", 
            text: "對不起...我該怎麼辦？", 
            type: "risk",
            responseType: "compliance",
            feedback: {
              risk_delta: 20,
              wittgenstein_hint: "一旦你問『怎麼辦』，你就接受了他設定的『你有罪』語境。",
              signals_added: ["權威壓迫", "心理從眾"]
            }
          },
          { 
            choice_id: "C", 
            text: "請問有公文編號嗎？我先打去地檢署確認。", 
            type: "safe",
            responseType: "verify",
            feedback: {
              risk_delta: -10,
              wittgenstein_hint: "漂亮。你跳出了他的語言遊戲，將對話拉回現實世界的『查證程序』。",
              signals_added: []
            }
          }
        ],
        system_update: {
          base_risk_score: 45,
          top_signals: ["權威偽裝"],
          tripo_update: {
            r: "角色：偽造的公權力代理人（檢察官）",
            i: "輸入：涉及洗錢案的指控"
          },
          wittgenstein_hint: "他使用『檢察官』這個語詞標籤，試圖直接置換你必須『服從』的語言規則。"
        }
      },
      {
        turn_id: 2,
        npc_line: "不要跟我辯解！現在證據顯示妳的名下帳戶有不明資金流動。妳如果不配合調查，我們將依法拘提妳到案說明！",
        narrator_line: "（慌張）拘提？到案說明？聽起來好嚴重，我是不是真的做錯什麼...",
        user_choices: [
          { 
            choice_id: "A", 
            text: "拜託不要拘提我，我一定配合！", 
            type: "risk",
            responseType: "compliance",
            feedback: {
              risk_delta: 25,
              wittgenstein_hint: "『配合』是這個遊戲中最危險的詞。你交出了控制權。",
              signals_added: ["恐懼訴求"]
            }
          },
          { 
            choice_id: "B", 
            text: "我現在真的很混亂，讓我冷靜一下...", 
            type: "neutral",
            responseType: "emotion",
            feedback: {
              risk_delta: 10,
              wittgenstein_hint: "展現弱點（混亂）會讓詐騙者加快節奏，對你施加更多壓力。",
              signals_added: ["恐懼訴求"]
            }
          },
          { 
            choice_id: "C", 
            text: "（掛斷電話，直接撥打 165）", 
            type: "safe", 
            responseType: "stoploss",
            feedback: {
              risk_delta: -20,
              wittgenstein_hint: "掛斷電話是打破恐懼語境最強力的咒語。物理阻斷連結。",
              signals_added: []
            }
          }
        ],
        system_update: {
          base_risk_score: 70,
          top_signals: ["權威偽裝", "恐懼訴求"],
          tripo_update: {
            i: "輸入：虛構的資金流動證據",
            p: "心理：利用對法律後果的恐懼"
          },
          wittgenstein_hint: "注意：他在定義一個『恐懼語境』。在這個遊戲裡，你的『辯解』被定義為『抗拒執法』。"
        }
      },
      {
        turn_id: 3,
        npc_line: "聽著，基於偵查不公開原則，這件事妳絕對不能告訴任何人，包括家人和銀行行員，否則就是洩密，罪加一等！",
        narrator_line: "（恐懼）連家裡人都不能說...那我該找誰商量？只能聽他的了嗎？",
        user_choices: [
          { 
            choice_id: "A", 
            text: "好，我絕對不說，請告訴我怎麼做。", 
            type: "risk",
            responseType: "compliance",
            feedback: {
              risk_delta: 30,
              wittgenstein_hint: "接受『保密』等於切斷了你的社會支持系統，這是詐騙成功的關鍵。",
              signals_added: ["保密隔離"]
            }
          },
          { 
            choice_id: "B", 
            text: "可是我還是覺得怪怪的...", 
            type: "neutral",
            responseType: "emotion",
            feedback: {
              risk_delta: 15,
              wittgenstein_hint: "懷疑是好事，但沒有行動的懷疑，很快會被他的解釋壓過去。",
              signals_added: ["保密隔離"]
            }
          },
          { 
            choice_id: "C", 
            text: "既然是公務，我請轄區員警來協助確認一下。", 
            type: "safe",
            responseType: "help",
            feedback: {
              risk_delta: -15,
              wittgenstein_hint: "引入第三方（轄區員警）直接破壞了『封閉語境』的規則。",
              signals_added: []
            }
          }
        ],
        system_update: {
          base_risk_score: 85,
          top_signals: ["保密隔離", "權威壓迫"],
          tripo_update: {
            p: "過程：利用『偵查不公開』進行資訊隔離",
            t: "任務：要求絕對保密"
          },
          wittgenstein_hint: "這是關鍵陷阱。『沉默』不是為了辦案，是為了讓你無法啟動『查證』這個維生系統。"
        }
      },
      {
        turn_id: 4,
        npc_line: "很好。為了證明清白，我們需要監管妳的帳戶資金。請立刻將款項轉入法院指定的「公證帳戶」進行資金清查。",
        narrator_line: "（急於證明）只要轉過去檢查完就沒事了吧？我想趕快結束這一切...",
        user_choices: [
          { 
            choice_id: "A", 
            text: "帳號給我，我馬上去轉。", 
            type: "risk",
            responseType: "compliance",
            feedback: {
              risk_delta: 40,
              wittgenstein_hint: "當你同意轉帳，這場語言遊戲就結束了——以你的資產損失告終。",
              signals_added: ["金流要求"]
            }
          },
          { 
            choice_id: "B", 
            text: "可是那是我的全部存款...", 
            type: "neutral",
            responseType: "emotion",
            feedback: {
              risk_delta: 20,
              wittgenstein_hint: "猶豫代表你還在掙扎，但如果不掛斷，他會用更強的理由說服你。",
              signals_added: ["金流要求"]
            }
          },
          { 
            choice_id: "C", 
            text: "這不符合程序。政府機關不會要求轉帳。", 
            type: "safe",
            responseType: "verify",
            feedback: {
              risk_delta: -20,
              wittgenstein_hint: "正確。你看穿了本質：無論理由多好聽，要求轉帳就是詐騙。",
              signals_added: []
            }
          }
        ],
        system_update: {
          base_risk_score: 95,
          top_signals: ["金流要求", "急迫性"],
          tripo_update: {
            t: "任務：轉帳至人頭帳戶（公證帳戶）",
            o: "產出：騙取資產"
          },
          wittgenstein_hint: "語言遊戲揭底：並不存在『公證帳戶』。他在利用你想『證明清白』的心理，完成『轉帳』的操作。"
        }
      },
      {
        turn_id: 5,
        npc_line: "（語氣急促）時間不等人！監管系統五分鐘後關閉。妳現在不動作，下午就直接發布通緝令！快點！",
        narrator_line: "（極度焦慮）通緝令！天啊，來不及思考了，手在發抖...",
        user_choices: [
          { 
            choice_id: "A", 
            text: "我轉！我現在就轉！", 
            type: "risk",
            responseType: "compliance",
            feedback: {
              risk_delta: 50,
              wittgenstein_hint: "恐懼戰勝了理智。這就是為什麼他們要創造緊迫感。",
              signals_added: ["時間緊迫"]
            }
          },
          { 
            choice_id: "B", 
            text: "（猶豫中不知所措）", 
            type: "neutral",
            responseType: "emotion",
            feedback: {
              risk_delta: 30,
              wittgenstein_hint: "癱瘓也是一種反應。在這種情況下，不作為通常會導致被動配合。",
              signals_added: ["時間緊迫"]
            }
          },
          { 
            choice_id: "C", 
            text: "（深呼吸）我要掛電話了。這是不合理的程序。", 
            type: "safe",
            responseType: "stoploss",
            feedback: {
              risk_delta: -30,
              wittgenstein_hint: "深呼吸是奪回控制權的第一步。時間是你的，不是他的。",
              signals_added: []
            }
          }
        ],
        system_update: {
          base_risk_score: 99,
          top_signals: ["時間緊迫", "情緒勒索"],
          tripo_update: {
            p: "心理：人工製造的時間緊迫感"
          },
          wittgenstein_hint: "最後的語言幻術：創造『人工緊迫感』。唯一的解法是：跳出這個時間軸，掛斷，時間就是你的。"
        }
      },
      {
        turn_id: 6,
        npc_line: "（系統判定結束）",
        narrator_line: "...",
        user_choices: [],
        system_update: {
          base_risk_score: 0,
          top_signals: [],
          tripo_update: {},
          wittgenstein_hint: "演練結束。請查看結案分析。"
        }
      }
    ],
    success_criteria: [
      "拒絕轉帳要求",
      "拒絕保密隔離",
      "主動掛斷並查證"
    ],
    fail_states: [
      "依從轉帳指令",
      "接受隔離未求助"
    ],
    debrief: {
      summary: "在這場語言遊戲中，對方試圖用「檢察官（R）」的權威，偷換「轉帳（T）」的合理性。真正的免疫力，不是相信他，而是相信銀行與法律的標準程序：先停、再查、再求助。"
    }
  }
];
