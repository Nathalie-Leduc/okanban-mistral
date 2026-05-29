admin
Username: jeremy
Password: admin
Rôle: admin

user
Username: toto
Password: user
Rôle: user

Test API Mistral
test Rapid API
Method: POST
URL: http://localhost:3000/mistral/prompt
Headers:
  Content-Type: application/json
  Authorization: Bearer {{token}}
Body:
{
  "prompt": "En une phrase, quelle est la couleur du ciel ?"
}

xhr.open("POST", "https://api.mistral.ai/v1/chat/completions");
xhr.setRequestHeader("Content-Type", "application/json");
xhr.setRequestHeader("Authorization", "Bearer {{token}}

xhr.send(data);

réponse :
{
  "id": "fdf4d34e05944b7e8cf6c746dfa46926",
  "created": 1766049964,
  "model": "mistral-small-latest",
  "usage": {
    "prompt_tokens": 14,
    "total_tokens": 46,
    "completion_tokens": 32
  },
  "object": "chat.completion",
  "choices": [
    {
      "index": 0,
      "finish_reason": "stop",
      "message": {
        "role": "assistant",
        "tool_calls": null,
        "content": "Le ciel est généralement bleu en journée, mais peut devenir rouge, orange ou violet au lever et coucher du soleil, tandis qu'il est noir la nuit."
      }
    }
  ]
}

Test routes :
Test RapidAPI
### **Avec RapidAPI Client :**
```

avec user
Method: POST
URL: http://localhost:3000/mistral/prompt
Headers:
  Content-Type: application/json
  Authorization: Bearer {{token}}
Body:
{
  "prompt": "En une phrase, quelle est la couleur du ciel ?"
}

Réponse:
{
  "text": "Le ciel est généralement bleu en journée, mais peut être rouge, orange ou violet au lever ou coucher du soleil, et noir la nuit."
}

avec admin :

Réponse:

{
  "text": "Le ciel est généralement bleu en journée, mais peut être rouge, orange ou violet au lever ou coucher du soleil, et noir la nuit."
}

curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "jeremy", "password": "admin"}'

  réponse
  {"token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxLCJpYXQiOjE3NjYwNTU0MTMsImV4cCI6MTc2NjA1OTAxM30.YfNoYH2Cc5sSq7sm6_SYTRHYqr0J2FA9bh49PD6V3Yw"}

curl -X POST http://localhost:3000/mistral/prompt \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxLCJpYXQiOjE3NjYwNTU0MTMsImV4cCI6MTc2NjA1OTAxM30.YfNoYH2Cc5sSq7sm6_SYTRHYqr0J2FA9bh49PD6V3Yw" \
  -d '{
    "prompt": "En une phrase, quelle est la couleur du ciel ?"
  }'

  réponse
  {"text":"Le ciel est généralement bleu en journée, mais peut être rouge, orange ou violet au lever ou coucher du soleil, et noir la nuit."


  # test orthographe
  on récupère le token

  Method: POST
URL: http://localhost:3000/auth/login

Headers:
Content-Type: application/json

Body (JSON):
{
  "username": "jeremy",
  "password": "admin"
}

eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxLCJpYXQiOjE3NjYwNzY1MjQsImV4cCI6MTc2NjA4MDEyNH0.-EYrZXHXqEbLz_N9MPvG_XDFO9qGbJZGl6w4PSkg7Sk

Method: POST
URL: http://localhost:3000/mistral/spellcheck

Headers:
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxLCJpYXQiOjE3NjYwNzY1MjQsImV4cCI6MTc2NjA4MDEyNH0.-EYrZXHXqEbLz_N9MPvG_XDFO9qGbJZGl6w4PSkg7Sk

Body (JSON):
{
  "text": "Jé des probleme avec lortograf et la gramère."
}
réponse :
{"text":"J’ai des problèmes avec l’orthographe et la grammaire."}

Method: POST
URL: http://localhost:3000/mistral/spellcheck

Headers:
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoyLCJpYXQiOjE3NjYwNzc4ODksImV4cCI6MTc2NjA4MTQ4OX0.O5kcxOOwTlP5Hnjh-MaO5xAN8dcBeJwWxjXih1H5nS0"

Body (JSON):
{
  "text": "Hier, je vais au marché et j'achete des fruits."
}
réponse :
{"text":"Hier, je suis allé au marché et j'ai acheté des fruits."}


{
  "text": "Les enfants joue dans le jardin. Il fesait beau et il avait beaucoup de fleur."
}

réponse :
{
  "text": "Les enfants jouent dans le jardin. Il faisait beau et il y avait beaucoup de fleurs."
}
