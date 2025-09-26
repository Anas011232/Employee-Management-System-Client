import React from "react";
import { motion } from "framer-motion";

const Modal = ({ children, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-lg shadow-lg w-full max-w-lg">
        <div className="p-4">
          <button onClick={onClose} className="float-right text-gray-500">✕</button>
          <div className="clear-both">{children}</div>
        </div>
      </motion.div>
    </div>
  );
};

export default Modal;
