"use client";

import React, { useState, useRef, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import SectionHeading from "../headingComponents/SectionHeading";
import Button from "./Button";
import Image from "next/image";
import "./Form.scss";

const validPackages = ["1", "5", "10"];

const massageOptions = [
  { value: "klasyczny-relaksacyjny", label: "Masaż klasyczny relaksacyjny" },
  { value: "aromaterapeutyczny", label: "Masaż aromaterapeutyczny" },
  { value: "ciepla-swieca", label: "Masaż ciepłą świecą" },
  { value: "kobido", label: "Masaż Kobido" },
  { value: "banka-chinska", label: "Masaż bańką chińską" },
  { value: "dla-par", label: "Masaż dla par" },
];

const packageOptions = [
  { value: "1", label: "Pojedynczy masaż (1 wizyta)" },
  { value: "5", label: "Pakiet 5 masaży" },
  { value: "10", label: "Pakiet 10 masaży" },
];

const CustomSelect = ({ name, label, options, value, onChange, disabled }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const selectedOption =
    options.find((opt) => opt.value === value) || options[0];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="form__dropdown" ref={dropdownRef}>
      <input type="hidden" name={name} value={value} />

      <button
        type="button"
        disabled={disabled}
        className={`form__input form__select-trigger ${isOpen ? "is-open" : ""}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={label}
      >
        <span>{selectedOption.label}</span>
        <svg
          className="form__select-arrow"
          width="12"
          height="8"
          viewBox="0 0 12 8"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M1 1.5L6 6.5L11 1.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {isOpen && (
        <ul className="form__select-menu" role="listbox" aria-label={label}>
          {options.map((option) => (
            <li
              key={option.value}
              role="option"
              aria-selected={option.value === value}
              className={`form__select-option ${
                option.value === value ? "is-selected" : ""
              }`}
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const Form = () => {
  const searchParams = useSearchParams();
  const pakietParam = searchParams.get("pakiet");

  const initialPackage = validPackages.includes(pakietParam)
    ? pakietParam
    : "1";

  const [values, setValues] = useState({
    name: "",
    city: "",
    email: "",
    phone: "",
    service: "klasyczny-relaksacyjny",
    package: initialPackage,
    message: "",
  });

  const [prevParam, setPrevParam] = useState(pakietParam);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(""); // "", "success", "error"

  if (pakietParam !== prevParam) {
    setPrevParam(pakietParam);
    if (validPackages.includes(pakietParam)) {
      setValues((prev) => ({
        ...prev,
        package: pakietParam,
      }));
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {
    const newErrors = {};
    let hasErrors = false;

    if (!values.name.trim()) {
      newErrors.name = "Imię jest wymagane";
      hasErrors = true;
    }
    if (!values.city.trim()) {
      newErrors.city = "Miejscowość jest wymagana";
      hasErrors = true;
    }
    if (!values.email.trim()) {
      newErrors.email = "Email jest wymagany";
      hasErrors = true;
    } else if (!/\S+@\S+\.\S+/.test(values.email)) {
      newErrors.email = "Niepoprawny email";
      hasErrors = true;
    }
    if (!values.phone.trim()) {
      newErrors.phone = "Telefon jest wymagany";
      hasErrors = true;
    } else if (!/^\d{9}$/.test(values.phone.replace(/\s+/g, ""))) {
      newErrors.phone = "Telefon musi mieć 9 cyfr";
      hasErrors = true;
    }

    setErrors(newErrors);
    return !hasErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus("");

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });
      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitStatus("success");
        setValues({
          name: "",
          city: "",
          email: "",
          phone: "",
          service: "klasyczny-relaksacyjny",
          package: initialPackage,
          message: "",
        });
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Błąd wysyłki:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="form">
      <div className="form__container">
        <div className="form__image-wrapper">
          <Image
            src="/reczniki-do-masazu-mobilnego.jpg"
            alt="Ręczniki do masażu relaksacyjnego"
            fill
            className="form__image"
          />
        </div>

        <div className="form__content">
          <div className="form__header">
            <SectionHeading isWhite firstText="Napisz " secondText="do Mnie" />
            <p className="form__text">
              Podaj miejscowość, wybrany masaż i dogodny termin. Odpowiedź
              przyjdzie na maila albo telefonicznie.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="form__form" noValidate>
            <div className="form__row">
              <div className="form__group">
                <input
                  type="text"
                  name="name"
                  placeholder="Imię"
                  value={values.name}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="form__input"
                />
                {errors.name && (
                  <span className="form__error">{errors.name}</span>
                )}
              </div>

              <div className="form__group">
                <input
                  type="text"
                  name="city"
                  placeholder="Miejscowość"
                  value={values.city}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="form__input"
                />
                {errors.city && (
                  <span className="form__error">{errors.city}</span>
                )}
              </div>
            </div>

            <div className="form__row">
              <div className="form__group">
                <input
                  type="email"
                  name="email"
                  placeholder="Adres e-mail"
                  value={values.email}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="form__input"
                />
                {errors.email && (
                  <span className="form__error">{errors.email}</span>
                )}
              </div>

              <div className="form__group">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Numer telefonu"
                  value={values.phone}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="form__input"
                />
                {errors.phone && (
                  <span className="form__error">{errors.phone}</span>
                )}
              </div>
            </div>

            <div className="form__row">
              <div className="form__group">
                <CustomSelect
                  name="service"
                  label="Wybierz rodzaj masażu"
                  options={massageOptions}
                  value={values.service}
                  onChange={(val) =>
                    setValues((prev) => ({ ...prev, service: val }))
                  }
                  disabled={isSubmitting}
                />
              </div>

              <div className="form__group">
                <CustomSelect
                  name="package"
                  label="Wybierz pakiet"
                  options={packageOptions}
                  value={values.package}
                  onChange={(val) =>
                    setValues((prev) => ({ ...prev, package: val }))
                  }
                  disabled={isSubmitting}
                />
              </div>
            </div>

            <div className="form__group">
              <textarea
                name="message"
                placeholder="Wiadomość (np. preferowany termin)"
                value={values.message}
                onChange={handleChange}
                disabled={isSubmitting}
                className="form__textarea"
              ></textarea>
            </div>

            {submitStatus === "success" && (
              <div className="form__status form__status--success">
                ✓ Formularz został pomyślnie wysłany. Dziękuję za zgłoszenie!
              </div>
            )}

            {submitStatus === "error" && (
              <div className="form__status form__status--error">
                ✕ Nie udało się wysłać zgłoszenia. Sprawdź połączenie lub spróbuj ponownie później.
              </div>
            )}

            <div className="form__button-wrapper">
              <Button light type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Wysyłanie..." : "Wyślij Wiadomość"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Form;