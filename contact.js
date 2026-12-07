// Web3Forms forwards each submission to the inbox the access key was created for
// (info@driteguide.com). The key is public by design; it only allows sending to that inbox.
const FORM_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "422f6324-179a-419a-bfee-16069e3ff5de";

const translations = {
    sq: {
        docTitle: "Kontakt | Dritë Guide",
        docDescription: "Kontakto Dritë Guide për listimin e biznesit tënd, bashkëpunime dhe pyetje të përgjithshme. Email, telefon, Instagram ose formular kontakti.",
        languageLabel: "Zgjidh gjuhën",
        menuLabel: "Menyja",
        backToTop: "Kthehu lart",
        navAbout: "Rreth nesh",
        navWhy: "Pse Shqipëria",
        navBusiness: "Biznese",
        navContact: "Kontakt",
        backButton: "Kthehu",
        pageEyebrow: "Kontakt për biznese",
        pageTitle: "Flasim direkt.",
        pageLead: "Nëse ke një biznes në Shqipëri dhe dëshiron të flasësh me Dritë Guide, na kontakto me të dhënat më poshtë.",
        emailLabel: "Email",
        phoneLabel: "Telefon",
        websiteLabel: "Website",
        instagramLabel: "Instagram",
        formJump: "Shkruaj një mesazh",
        formEyebrow: "Formulari i kontaktit",
        formTitle: "Na shkruaj.",
        formIntro: "Plotëso formularin dhe mesazhi yt do të na arrijë direkt në info@driteguide.com.",
        fieldName: "Emri",
        fieldNamePlaceholder: "Emri dhe mbiemri",
        fieldEmail: "Email",
        fieldEmailPlaceholder: "emri@shembull.com",
        fieldCompany: "Biznesi (opsionale)",
        fieldCompanyPlaceholder: "Emri i biznesit",
        fieldPhone: "Telefon (opsionale)",
        fieldPhonePlaceholder: "+355 …",
        fieldTopic: "Tema",
        topicListing: "Listim biznesi",
        topicPartnership: "Bashkëpunim",
        topicQuestion: "Pyetje e përgjithshme",
        fieldMessage: "Mesazhi",
        fieldMessagePlaceholder: "Si mund të të ndihmojmë?",
        formPrivacy: "Të dhënat e tua përdoren vetëm për t'iu përgjigjur mesazhit.",
        formSubmit: "Dërgo mesazhin",
        formSending: "Po dërgohet…",
        formSuccess: "Faleminderit! Mesazhi u dërgua. Do të të përgjigjemi së shpejti.",
        formError: "Mesazhi nuk u dërgua. Provo përsëri ose shkruaj direkt në info@driteguide.com.",
        errName: "Shkruaj emrin tënd.",
        errEmail: "Shkruaj një adresë email të vlefshme.",
        errMessage: "Mesazhi duhet të ketë të paktën 10 karaktere.",
        footerBrand: "© 2026 Dritë Guide",
        footerLine: "Ndiq dritën tënde."
    },
    en: {
        docTitle: "Contact | Dritë Guide",
        docDescription: "Contact Dritë Guide to list your business, discuss partnerships or ask general questions – by email, phone, Instagram or the contact form.",
        languageLabel: "Choose language",
        menuLabel: "Menu",
        backToTop: "Back to top",
        navAbout: "About",
        navWhy: "Why Albania",
        navBusiness: "Businesses",
        navContact: "Contact",
        backButton: "Back",
        pageEyebrow: "Business contact",
        pageTitle: "Let’s talk directly.",
        pageLead: "If you have a business in Albania and want to speak with Dritë Guide, contact us using the details below.",
        emailLabel: "Email",
        phoneLabel: "Phone",
        websiteLabel: "Website",
        instagramLabel: "Instagram",
        formJump: "Write a message",
        formEyebrow: "Contact form",
        formTitle: "Write to us.",
        formIntro: "Fill in the form and your message goes straight to info@driteguide.com.",
        fieldName: "Name",
        fieldNamePlaceholder: "Full name",
        fieldEmail: "Email",
        fieldEmailPlaceholder: "name@example.com",
        fieldCompany: "Business (optional)",
        fieldCompanyPlaceholder: "Business name",
        fieldPhone: "Phone (optional)",
        fieldPhonePlaceholder: "+41 …",
        fieldTopic: "Topic",
        topicListing: "Business listing",
        topicPartnership: "Partnership",
        topicQuestion: "General question",
        fieldMessage: "Message",
        fieldMessagePlaceholder: "How can we help?",
        formPrivacy: "Your details are only used to reply to your message.",
        formSubmit: "Send message",
        formSending: "Sending…",
        formSuccess: "Thank you! Your message has been sent. We will get back to you soon.",
        formError: "The message could not be sent. Please try again or write directly to info@driteguide.com.",
        errName: "Please enter your name.",
        errEmail: "Please enter a valid email address.",
        errMessage: "Your message needs at least 10 characters.",
        footerBrand: "© 2026 Dritë Guide",
        footerLine: "Follow your light."
    },
    de: {
        docTitle: "Kontakt | Dritë Guide",
        docDescription: "Kontaktiere Dritë Guide für Kooperationen, lokale Unternehmen und allgemeine Fragen.",
        languageLabel: "Sprache wählen",
        menuLabel: "Menü",
        backToTop: "Nach oben",
        navAbout: "Über uns",
        navWhy: "Warum Albanien",
        navBusiness: "Unternehmen",
        navContact: "Kontakt",
        backButton: "Zurück",
        pageEyebrow: "Kontakt für Unternehmen",
        pageTitle: "Lass uns direkt sprechen.",
        pageLead: "Wenn du ein Unternehmen in Albanien hast und mit Dritë Guide sprechen möchtest, kontaktiere uns über die folgenden Angaben.",
        emailLabel: "E-Mail",
        phoneLabel: "Telefon",
        websiteLabel: "Website",
        instagramLabel: "Instagram",
        formJump: "Nachricht schreiben",
        formEyebrow: "Kontaktformular",
        formTitle: "Schreib uns.",
        formIntro: "Fülle das Formular aus – deine Nachricht landet direkt bei info@driteguide.com.",
        fieldName: "Name",
        fieldNamePlaceholder: "Vor- und Nachname",
        fieldEmail: "E-Mail",
        fieldEmailPlaceholder: "name@beispiel.ch",
        fieldCompany: "Unternehmen (optional)",
        fieldCompanyPlaceholder: "Name des Unternehmens",
        fieldPhone: "Telefon (optional)",
        fieldPhonePlaceholder: "+41 …",
        fieldTopic: "Thema",
        topicListing: "Eintrag für mein Unternehmen",
        topicPartnership: "Kooperation",
        topicQuestion: "Allgemeine Frage",
        fieldMessage: "Nachricht",
        fieldMessagePlaceholder: "Wie können wir helfen?",
        formPrivacy: "Deine Angaben werden nur verwendet, um auf deine Nachricht zu antworten.",
        formSubmit: "Nachricht senden",
        formSending: "Wird gesendet…",
        formSuccess: "Danke! Deine Nachricht wurde gesendet. Wir melden uns bald.",
        formError: "Die Nachricht konnte nicht gesendet werden. Bitte versuche es erneut oder schreib direkt an info@driteguide.com.",
        errName: "Bitte gib deinen Namen ein.",
        errEmail: "Bitte gib eine gültige E-Mail-Adresse ein.",
        errMessage: "Deine Nachricht braucht mindestens 10 Zeichen.",
        footerBrand: "© 2026 Dritë Guide",
        footerLine: "Folge deinem Licht."
    },
    es: {
        docTitle: "Contacto | Dritë Guide",
        docDescription: "Contacta con Dritë Guide para colaboraciones, negocios locales y preguntas generales.",
        languageLabel: "Elegir idioma",
        menuLabel: "Menú",
        backToTop: "Volver arriba",
        navAbout: "Nosotros",
        navWhy: "Por qué Albania",
        navBusiness: "Negocios",
        navContact: "Contacto",
        backButton: "Volver",
        pageEyebrow: "Contacto para negocios",
        pageTitle: "Hablemos directamente.",
        pageLead: "Si tienes un negocio en Albania y quieres hablar con Dritë Guide, contáctanos con los datos de abajo.",
        emailLabel: "Correo",
        phoneLabel: "Teléfono",
        websiteLabel: "Sitio web",
        instagramLabel: "Instagram",
        formJump: "Escribir un mensaje",
        formEyebrow: "Formulario de contacto",
        formTitle: "Escríbenos.",
        formIntro: "Rellena el formulario y tu mensaje llegará directamente a info@driteguide.com.",
        fieldName: "Nombre",
        fieldNamePlaceholder: "Nombre y apellido",
        fieldEmail: "Correo",
        fieldEmailPlaceholder: "nombre@ejemplo.com",
        fieldCompany: "Negocio (opcional)",
        fieldCompanyPlaceholder: "Nombre del negocio",
        fieldPhone: "Teléfono (opcional)",
        fieldPhonePlaceholder: "+34 …",
        fieldTopic: "Tema",
        topicListing: "Registrar mi negocio",
        topicPartnership: "Colaboración",
        topicQuestion: "Pregunta general",
        fieldMessage: "Mensaje",
        fieldMessagePlaceholder: "¿Cómo podemos ayudarte?",
        formPrivacy: "Tus datos solo se usan para responder a tu mensaje.",
        formSubmit: "Enviar mensaje",
        formSending: "Enviando…",
        formSuccess: "¡Gracias! Tu mensaje ha sido enviado. Te responderemos pronto.",
        formError: "No se pudo enviar el mensaje. Inténtalo de nuevo o escribe directamente a info@driteguide.com.",
        errName: "Escribe tu nombre.",
        errEmail: "Escribe un correo electrónico válido.",
        errMessage: "Tu mensaje necesita al menos 10 caracteres.",
        footerBrand: "© 2026 Dritë Guide",
        footerLine: "Sigue tu luz."
    },
    fr: {
        docTitle: "Contact | Dritë Guide",
        docDescription: "Contactez Dritë Guide pour des partenariats, des entreprises locales et des questions générales.",
        languageLabel: "Choisir la langue",
        menuLabel: "Menu",
        backToTop: "Retour en haut",
        navAbout: "À propos",
        navWhy: "Pourquoi l'Albanie",
        navBusiness: "Entreprises",
        navContact: "Contact",
        backButton: "Retour",
        pageEyebrow: "Contact entreprises",
        pageTitle: "Parlons directement.",
        pageLead: "Si vous avez une entreprise en Albanie et souhaitez échanger avec Dritë Guide, contactez-nous via les coordonnées ci-dessous.",
        emailLabel: "E-mail",
        phoneLabel: "Téléphone",
        websiteLabel: "Site web",
        instagramLabel: "Instagram",
        formJump: "Écrire un message",
        formEyebrow: "Formulaire de contact",
        formTitle: "Écrivez-nous.",
        formIntro: "Remplissez le formulaire : votre message arrive directement à info@driteguide.com.",
        fieldName: "Nom",
        fieldNamePlaceholder: "Prénom et nom",
        fieldEmail: "E-mail",
        fieldEmailPlaceholder: "nom@exemple.fr",
        fieldCompany: "Entreprise (facultatif)",
        fieldCompanyPlaceholder: "Nom de l'entreprise",
        fieldPhone: "Téléphone (facultatif)",
        fieldPhonePlaceholder: "+33 …",
        fieldTopic: "Sujet",
        topicListing: "Référencer mon entreprise",
        topicPartnership: "Partenariat",
        topicQuestion: "Question générale",
        fieldMessage: "Message",
        fieldMessagePlaceholder: "Comment pouvons-nous vous aider ?",
        formPrivacy: "Vos données servent uniquement à répondre à votre message.",
        formSubmit: "Envoyer le message",
        formSending: "Envoi en cours…",
        formSuccess: "Merci ! Votre message a été envoyé. Nous vous répondrons rapidement.",
        formError: "Le message n'a pas pu être envoyé. Réessayez ou écrivez directement à info@driteguide.com.",
        errName: "Veuillez indiquer votre nom.",
        errEmail: "Veuillez indiquer une adresse e-mail valide.",
        errMessage: "Votre message doit contenir au moins 10 caractères.",
        footerBrand: "© 2026 Dritë Guide",
        footerLine: "Suivez votre lumière."
    },
    it: {
        docTitle: "Contatti | Dritë Guide",
        docDescription: "Contatta Dritë Guide per collaborazioni, attività locali e domande generali.",
        languageLabel: "Scegli la lingua",
        menuLabel: "Menu",
        backToTop: "Torna su",
        navAbout: "Chi siamo",
        navWhy: "Perché l'Albania",
        navBusiness: "Attività",
        navContact: "Contatti",
        backButton: "Indietro",
        pageEyebrow: "Contatti per le attività",
        pageTitle: "Parliamo direttamente.",
        pageLead: "Se hai un'attività in Albania e vuoi parlare con Dritë Guide, contattaci con i dati qui sotto.",
        emailLabel: "Email",
        phoneLabel: "Telefono",
        websiteLabel: "Sito web",
        instagramLabel: "Instagram",
        formJump: "Scrivi un messaggio",
        formEyebrow: "Modulo di contatto",
        formTitle: "Scrivici.",
        formIntro: "Compila il modulo: il tuo messaggio arriva direttamente a info@driteguide.com.",
        fieldName: "Nome",
        fieldNamePlaceholder: "Nome e cognome",
        fieldEmail: "Email",
        fieldEmailPlaceholder: "nome@esempio.it",
        fieldCompany: "Attività (facoltativo)",
        fieldCompanyPlaceholder: "Nome dell'attività",
        fieldPhone: "Telefono (facoltativo)",
        fieldPhonePlaceholder: "+39 …",
        fieldTopic: "Argomento",
        topicListing: "Inserire la mia attività",
        topicPartnership: "Collaborazione",
        topicQuestion: "Domanda generale",
        fieldMessage: "Messaggio",
        fieldMessagePlaceholder: "Come possiamo aiutarti?",
        formPrivacy: "I tuoi dati vengono usati solo per rispondere al tuo messaggio.",
        formSubmit: "Invia messaggio",
        formSending: "Invio in corso…",
        formSuccess: "Grazie! Il tuo messaggio è stato inviato. Ti risponderemo presto.",
        formError: "Non è stato possibile inviare il messaggio. Riprova o scrivi direttamente a info@driteguide.com.",
        errName: "Inserisci il tuo nome.",
        errEmail: "Inserisci un indirizzo email valido.",
        errMessage: "Il messaggio deve contenere almeno 10 caratteri.",
        footerBrand: "© 2026 Dritë Guide",
        footerLine: "Segui la tua luce."
    }
};

initI18n(translations);

/* ---------- Contact form ---------- */
const form = document.querySelector("[data-contact-form]");
const submitButton = form.querySelector("[data-form-submit]");
const statusMessage = form.querySelector("[data-form-status]");
const messageField = form.querySelector("#cf-message");
const charCount = form.querySelector("[data-char-count]");
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validators = {
    name: (value) => (value.trim().length >= 2 ? "" : "errName"),
    email: (value) => (EMAIL_PATTERN.test(value.trim()) ? "" : "errEmail"),
    message: (value) => (value.trim().length >= 10 ? "" : "errMessage")
};

function showFieldError(name, errorKey) {
    const input = form.elements[name];
    const errorElement = form.querySelector(`[data-error-for="${name}"]`);
    input.setAttribute("aria-invalid", String(Boolean(errorKey)));
    input.closest(".field").classList.toggle("has-error", Boolean(errorKey));
    errorElement.textContent = errorKey ? t(errorKey) : "";
    errorElement.dataset.key = errorKey;
}

function validateField(name) {
    const errorKey = validators[name](form.elements[name].value);
    showFieldError(name, errorKey);
    return !errorKey;
}

function validateForm() {
    return Object.keys(validators).map(validateField).every(Boolean);
}

function setStatus(key, type) {
    statusMessage.textContent = key ? t(key) : "";
    statusMessage.dataset.key = key || "";
    statusMessage.dataset.status = type || "";
}

function updateCharCount() {
    const length = messageField.value.length;
    charCount.textContent = `${length} / ${messageField.maxLength}`;
    charCount.classList.toggle("is-near-limit", length > messageField.maxLength * 0.9);
}

Object.keys(validators).forEach((name) => {
    const input = form.elements[name];
    input.addEventListener("blur", () => {
        if (input.value) validateField(name);
    });
    input.addEventListener("input", () => {
        if (input.closest(".field").classList.contains("has-error")) validateField(name);
    });
});

messageField.addEventListener("input", updateCharCount);

// Keep visible error and status texts in the selected language.
document.addEventListener("drite:languagechange", () => {
    form.querySelectorAll(".field-error").forEach((element) => {
        if (element.dataset.key) element.textContent = t(element.dataset.key);
    });
    if (statusMessage.dataset.key) statusMessage.textContent = t(statusMessage.dataset.key);
});

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    setStatus("", "");

    if (!validateForm()) {
        form.querySelector("[aria-invalid='true']").focus();
        return;
    }

    // Bots fill the hidden field; silently pretend success.
    if (form.elements.botcheck.value) {
        form.reset();
        setStatus("formSuccess", "success");
        return;
    }

    const data = new FormData(form);
    const topicLabel = t(`topic${data.get("topic").charAt(0).toUpperCase()}${data.get("topic").slice(1)}`);
    const payload = {
        name: data.get("name").trim(),
        email: data.get("email").trim(),
        company: data.get("company").trim() || "-",
        phone: data.get("phone").trim() || "-",
        topic: topicLabel,
        message: data.get("message").trim(),
        language: document.documentElement.lang,
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `Dritë Guide – ${topicLabel} – ${data.get("name").trim()}`,
        from_name: "Dritë Guide Website",
        replyto: data.get("email").trim(),
        botcheck: ""
    };

    form.classList.add("is-sending");
    submitButton.disabled = true;
    setStatus("formSending", "neutral");

    try {
        const response = await fetch(FORM_ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload)
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || result.success !== true) throw new Error(result.message || "Request failed");

        form.reset();
        updateCharCount();
        form.classList.add("is-sent");
        setStatus("formSuccess", "success");
        setTimeout(() => form.classList.remove("is-sent"), 4000);
    } catch (error) {
        setStatus("formError", "error");
    } finally {
        form.classList.remove("is-sending");
        submitButton.disabled = false;
    }
});

updateCharCount();
