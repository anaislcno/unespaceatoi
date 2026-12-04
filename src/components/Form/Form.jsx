import { useState } from "react";
import "./form.scss";

function Form() {
  const [result, setResult] = useState("");
  const [isSending, setIsSending] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSending(true);
    setResult("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: new FormData(form),
      });
      const data = await response.json();
      if (!data.success) throw new Error("Échec de l'envoi");
      setResult("Message envoyé !");
      form.reset();
    } catch {
      setResult("Oups, cela n'a pas fonctionné, réessaie un peu plus tard.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <form className="form" onSubmit={onSubmit}>
      <input
        type="hidden"
        name="access_key"
        value={import.meta.env.VITE_WEB3FORMS_KEY}
      />
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} />
      <div className="form--row">
        <div className="form__field">
          <label htmlFor="name">
            Nom<span className="required">*</span>
          </label>
          <input
            id="name"
            type="text"
            name="name"
            autoComplete="name"
            required
          />
        </div>
        <div className="form__field">
          <label htmlFor="firstname">
            Prénom<span className="required">*</span>
          </label>
          <input
            id="firstname"
            type="text"
            name="firstname"
            autoComplete="firstname"
            required
          />
        </div>
      </div>
      <div className="form--row">
        <div className="form__field">
          <label htmlFor="email">
            Email<span className="required">*</span>
          </label>
          <input
            id="email"
            type="email"
            name="email"
            autoComplete="email"
            required
          />
        </div>
        <div className="form__field">
          <label htmlFor="phone">Téléphone</label>
          <input id="phone" type="tel" name="phone" autoComplete="tel" />
        </div>
      </div>
      <div className="form__field">
        <label htmlFor="subject">
          Sujet<span className="required">*</span>
        </label>
        <input id="subject" type="text" name="subject" required />
      </div>
      <div className="form__field">
        <label htmlFor="message">
          Message<span className="required">*</span>
        </label>
        <textarea id="message" name="message" required />
      </div>
      <fieldset className="form__field--radio">
        <legend>Comment avez-vous découvert ce site ?</legend>
        <div className="form--row">
          <div>
            <input
              type="radio"
              id="socialmedia"
              name="decouverte"
              value="Réseaux sociaux"
            />
            <label htmlFor="socialmedia">Réseaux sociaux</label>
          </div>
          <div>
            <input
              type="radio"
              id="search"
              name="decouverte"
              value="Recherche en ligne"
            />
            <label htmlFor="search">Recherche en ligne</label>
          </div>
          <div>
            <input
              type="radio"
              id="recommendation"
              name="decouverte"
              value="Recommandation"
            />
            <label htmlFor="recommendation">Recommandation</label>
          </div>
        </div>
      </fieldset>
      <div className="form__field--checkbox">
        <input id="consent" type="checkbox" name="consent" required />
        <label htmlFor="consent">
          J'accepte que mes données soient utilisées pour me recontacter
          <span className="required">*</span>
        </label>
      </div>
      <button type="submit" disabled={isSending}>
        {isSending ? "Envoi…" : "Envoyer"}
      </button>
      {/* <p role="status">{result}</p> */}
      <p><span className="required">*</span> Champs obligatoires</p>
    </form>
  );
}

export default Form;
