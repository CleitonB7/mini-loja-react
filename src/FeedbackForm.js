import React, { useState } from "react";

function FeedbackForm() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [comentario, setComentario] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Nome: ${nome}\nEmail: ${email}\nComentário: ${comentario}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={nome} onChange={(e) => setNome(e.target.value)} />
      <input value={email} onChange={(e) => setEmail(e.target.value)} />
      <textarea value={comentario} onChange={(e) => setComentario(e.target.value)} />
      <button>Enviar</button>
    </form>
  );
}

export default FeedbackForm;
