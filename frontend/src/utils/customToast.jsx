import React from "react";
import toast from "react-hot-toast";
import { AiOutlineCheckCircle, AiOutlineCloseCircle } from "react-icons/ai";
import config from "../../config";

export const slideToast = (msg, type = "default",duration = 1000) => {
  // Determine starting transform based on config
  const startTransform = config.toast_position === "right" ? "translateX(100%)" : "translateY(-50%) scale(0.5)";
  const endTransform = "translateX(0) translateY(0) scale(1)";

  toast.custom((t) => (
    <>
      <style>
        {`
          /* Toast slide in */
          .toast-slide {
            animation: toastIn 0.30s ease forwards;
          }

          /* Toast slide out */
          .toast-slide-exit {
            animation: toastOut 0.30s ease forwards;
          }

          @keyframes toastIn {
            0% {
              transform: ${startTransform};
              opacity: 0;
            }
            100% {
              transform: ${endTransform};
              opacity: 1;
            }
          }

          @keyframes toastOut {
            0% {
              transform: ${endTransform};
              opacity: 1;
            }
            100% {
              transform: ${startTransform};
              opacity: 0;
            }
          }
        `}
      </style>

      <div
        className={t.visible ? "toast-slide" : "toast-slide-exit"}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          padding: "12px 18px",
          borderRadius: "8px",
          color: "#fff",
          background:
            type === "success"
              ? "#d4edda"
              : type === "error"
              ? "#ff4d4f"
              : "#333",
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
          fontSize: "15px",
          fontWeight: "500",
          minWidth: "220px",
        }}
      >
        {type === "success" && (
          <AiOutlineCheckCircle style={{ fontSize: "20px", color: "#52c41a" }} />
        )}
        {type === "error" && (
          <AiOutlineCloseCircle style={{ fontSize: "20px", color: "#fff" }} />
        )}
        <span style={{ color: type === "success" ? "#000" : "#fff" }}>{msg}</span>
      </div>
    </>
  ), { duration });
};