import axios from "axios";
import { env } from "../config/env.js";

const LINE_BASE = "https://api.line.me/v2/bot";

function headers() {
  return {
    Authorization: `Bearer ${env.LINE_CHANNEL_ACCESS_TOKEN}`,
    "Content-Type": "application/json",
  };
}

export async function replyText(replyToken, text) {
  return axios.post(
    `${LINE_BASE}/message/reply`,
    { replyToken, messages: [{ type: "text", text }] },
    { headers: headers() }
  );
}

// export async function replyMessages(replyToken, messages) {
//   return axios.post(
//     `${LINE_BASE}/message/reply`,
//     { replyToken, messages },
//     { headers: headers() }
//   );
// }

export async function replyMessages(replyToken) {
  return axios.post(
    `${LINE_BASE}/message/reply`,
    {
      replyToken,
      messages: [
        { type: "text", text: "ข้อความที่ 1" },
        { type: "text", text: "ข้อความที่ 2" },
        { type: "text", text: "ข้อความที่ 3" },
        { type: "text", text: "ข้อความที่ 4" },
        { type: "text", text: "ข้อความที่ 5" }
      ]
    },
    { headers: headers() }
  );
}

export async function replyFlexMessages(replyToken) {
  return axios.post(
    `${LINE_BASE}/message/reply`,
    {
      replyToken,
      messages: [
        {
          type: "flex",
          altText: "Test",
          contents: {
  "type": "bubble",
  "hero": {
    "type": "image",
    "url": "https://scdn.line-apps.com/n/channel_devcenter/img/fx/01_2_restaurant.png",
    "size": "full",
    "aspectRatio": "20:13",
    "aspectMode": "cover",
    "action": {
      "type": "uri",
      "label": "Action",
      "uri": "https://linecorp.com"
    }
  },
  "body": {
    "type": "box",
    "layout": "vertical",
    "spacing": "md",
    "action": {
      "type": "uri",
      "label": "Action",
      "uri": "https://linecorp.com"
    },
    "contents": [
      {
        "type": "text",
        "text": "Brown's Burger",
        "weight": "bold",
        "size": "xl",
        "contents": []
      },
      {
        "type": "box",
        "layout": "vertical",
        "spacing": "sm",
        "contents": [
          {
            "type": "box",
            "layout": "baseline",
            "contents": [
              {
                "type": "icon",
                "url": "https://scdn.line-apps.com/n/channel_devcenter/img/fx/restaurant_regular_32.png"
              },
              {
                "type": "text",
                "text": "$10.5",
                "weight": "bold",
                "margin": "sm",
                "contents": []
              },
              {
                "type": "text",
                "text": "400kcl",
                "size": "sm",
                "color": "#AAAAAA",
                "align": "end",
                "contents": []
              }
            ]
          },
          {
            "type": "box",
            "layout": "baseline",
            "contents": [
              {
                "type": "icon",
                "url": "https://scdn.line-apps.com/n/channel_devcenter/img/fx/restaurant_large_32.png"
              },
              {
                "type": "text",
                "text": "$15.5",
                "weight": "bold",
                "flex": 0,
                "margin": "sm",
                "contents": []
              },
              {
                "type": "text",
                "text": "550kcl",
                "size": "sm",
                "color": "#AAAAAA",
                "align": "end",
                "contents": []
              }
            ]
          }
        ]
      },
      {
        "type": "text",
        "text": "Sauce, Onions, Pickles, Lettuce & Cheese",
        "size": "xxs",
        "color": "#AAAAAA",
        "wrap": true,
        "contents": []
      }
    ]
  },
  "footer": {
    "type": "box",
    "layout": "vertical",
    "contents": [
      {
        "type": "spacer",
        "size": "xxl"
      },
      {
        "type": "button",
        "action": {
          "type": "uri",
          "label": "Add to Cart",
          "uri": "https://linecorp.com"
        },
        "color": "#905C44",
        "style": "primary"
      }
    ]
  }
},
        }
      ]
    },
    { headers: headers() }
  );
}

export async function replyQuick(replyToken) {
  return axios.post(
    `${LINE_BASE}/message/reply`,
    {
      replyToken,
      messages: [
          {
    type: "text",
    text: "ต้องการทำอะไรต่อ?",
    quickReply: {
      items: [
        {
          type: "action",
          action: {
            type: "message",
            label: "ดูเมนู",
            text: "menu"
          }
        },
        {
          type: "action",
          action: {
            type: "message",
            label: "ติดต่อเรา",
            text: "contact"
          }
        }
      ]
    }
  }
      ]
    },
    { headers: headers() }
  );
}

export async function pushText(to, text) {
  return axios.post(
    `${LINE_BASE}/message/push`,
    { to, messages: [{ type: "text", text }] },
    { headers: headers() }
  );
}

export async function multicastText(to, text) {
  return axios.post(
    `${LINE_BASE}/message/multicast`,
    { to:"U09445e1c02c1a47e7666f5e9a363b652", messages: [{ type: "text", text }] },
    { headers: headers() }
  );
}
