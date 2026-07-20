import { useState, useEffect, useRef } from "react";
import { FaComment, FaTimes, FaRobot, FaUser } from "react-icons/fa";
import { motion } from "framer-motion";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import "./ChatWidget.css";


function ChatWidget() {

  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [typing, setTyping] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hi! 👋 How can I help you today?"
    }
  ]);


  const chatEndRef = useRef(null);


  useEffect(() => {

    chatEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });

  }, [messages, typing]);



  const sendMessage = async () => {

    if (!message.trim()) return;


    const userText = message;


    setMessages(prev => [
      ...prev,
      {
        sender: "user",
        text: userText
      }
    ]);


    setMessage("");
    setTyping(true);



    try {

      const response = await axios.post(
        "https://wantrix-chatbot-server.onrender.com/chat",
        {
          message: userText,
          history: messages
        }
      );


      setTimeout(() => {

        setMessages(prev => [
          ...prev,
          {
            sender: "ai",
            text: response.data.reply
          }
        ]);

        setTyping(false);

      }, 1000);



    } catch(error) {

      console.error(error);

      setTyping(false);


      setMessages(prev => [
        ...prev,
        {
          sender:"ai",
          text:"Sorry, something went wrong."
        }
      ]);

    }

  };



  return (

    <>


    {open && (

      <motion.div
        className="chat-window"
        initial={{opacity:0,y:30}}
        animate={{opacity:1,y:0}}
      >


        <div className="chat-header">

          <span>
            🤖 Wantrix Assistant
          </span>


          <FaTimes
            onClick={()=>setOpen(false)}
            style={{cursor:"pointer"}}
          />

        </div>



        <div className="chat-body">


        {messages.map((msg,index)=>(


          <div
            key={index}
            className={
              msg.sender === "user"
              ? "chat-row user-row"
              : "chat-row ai-row"
            }
          >


            <div className="avatar">

              {
                msg.sender === "user"
                ? <FaUser/>
                : <FaRobot/>
              }

            </div>



            <div
              className={
                msg.sender === "user"
                ? "chat-bubble user-bubble"
                : "chat-bubble ai-bubble"
              }
            >

              <ReactMarkdown>
                {msg.text}
              </ReactMarkdown>

            </div>


          </div>


        ))}



        {typing && (

          <div className="chat-row ai-row">

            <div className="avatar">
              <FaRobot/>
            </div>


            <div className="chat-bubble ai-bubble typing">

              <span></span>
              <span></span>
              <span></span>

            </div>


          </div>

        )}



        <div ref={chatEndRef}></div>


        </div>




        <div className="chat-input">

          <input

            value={message}

            onChange={(e)=>setMessage(e.target.value)}

            placeholder="Type your message..."

            onKeyDown={(e)=>{

              if(e.key==="Enter")
              {
                sendMessage();
              }

            }}

          />

        </div>



      </motion.div>

    )}



    <button

      className="chat-button"

      onClick={()=>setOpen(!open)}

    >

      {
        open
        ? <FaTimes/>
        : <FaComment/>
      }

    </button>


    </>

  );

}


export default ChatWidget;