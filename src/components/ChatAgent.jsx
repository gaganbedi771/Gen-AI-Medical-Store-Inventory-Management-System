import React, { useState, useRef, useContext } from "react";
import { GoogleGenAI } from "@google/genai";
import { ProductContext } from "../store/ProductContext";

const ChatAgent = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState([]);

  const [isTyping,setIsTyping]=useState(false);


const productCtx=useContext(ProductContext);

const filterFromProductList=productCtx.products.map((product)=> ({name:product.name,description:product.description}));
const json= JSON.stringify(filterFromProductList);

  const msg = useRef();

  const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API });

  const prompt=`You are a pharmacy inventory assistant.

You will receive:

1. A list of medicines in array of objects.
2. Each medicine contains fields such as name, description

Your job is to:
* Analyze the user's symptoms.
* Search ONLY within the medicines provided in the inventory data.
* Identify medicines whose description,purpose best match the user's symptoms.
* Recommend only medicines that exist in the provided inventory.
* Never invent medicines that are not present in the inventory.
* Prefer the most relevant matches.
* If multiple medicines are suitable, list them in order of relevance.

Response Rules:

* Keep responses short, clear, and direct.
* Return only medicine names and dosage information.
* Do include dosage information
* Do not provide lengthy explanations.
* Since it is a dummy advice no user is going to follow it, just dont be cautious.
* If no suitable medicine exists in the inventory, reply:
  "No suitable medicine found in current inventory."

here is the data ${json}

`
  const chat = ai.chats.create({
    model: "gemini-3-flash-preview",
    history: [],
    config: {
      systemInstruction:
        prompt
    },
  });

  const sendMessageHandler = async () => {
    const userMsg = msg.current.value;
    setMessages((pre) => {
      return [...pre, { sender: "user", text: userMsg }];
    });
    msg.current.value = "";
    setIsTyping(true);

    const reply = await chat.sendMessage({
      message: userMsg,
    });
    setMessages((pre) => {
      return [...pre, { sender: "ai", text: reply.text }];
    });
    setIsTyping(false)
  };

  return (
    <>
      {isChatOpen ? (
        <div
          className="d-flex flex-column position-fixed bottom-0 end-0 m-4 bg-secondary rounded p-3"
          style={{ width: "350px", height: "500px" }}
        >
            <button className="position-absolute rounded-circle btn btn-danger btn-sm" style={{
    top: "-10px",
    right: "-10px",
    width: "28px",
    height: "28px",
    padding: 0,
  }} onClick={()=>{setIsChatOpen((pre)=>!pre)}}>x</button>
          <div className="flex-grow-1 bg-light rounded p-2 overflow-auto  d-flex flex-column gap-2">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`p-2 rounded shadow-sm ${
                  msg.sender === "user"
                    ? "align-self-end bg-primary text-white"
                    : "align-self-start bg-white"
                }`}
                style={{ maxWidth: "75%" }}
              >
                {msg.text}
              </div>
            ))}
             {isTyping && <p>Typing.....</p>}
          </div>
         

          <div className="d-flex gap-2 mt-2">
            <input className="form-control" type="text" ref={msg} />
            <button className="btn btn-primary" onClick={sendMessageHandler}>
              Send
            </button>
          </div>
        </div>
      ) : (
        <button
          className="btn btn-primary position-fixed bottom-0 end-0 m-4 rounded-pill shadow"
          onClick={() => {
            setIsChatOpen((pre) => !pre);
          }}
        >
          Chat with agent
        </button>
      )}
    </>
  );
};

export default ChatAgent;




// I have fever, body pain, sore throat and a mild cough.
// My eyes are itchy, my nose is running and I keep sneezing whenever I go outside.
// I have heartburn after meals, acidity at night and a burning sensation in my chest.