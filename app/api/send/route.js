import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);
const NTFY_URL = process.env.NTFY_URL || process.env.NEXT_PUBLIC_NTFY_URL;

export async function POST(req) {
  try {
    const body = await req.json();

    const {
      name,
      city,
      email,
      phone,
      service,
      package: massagePackage,
      message,
      type,
    } = body;

    // ==========================================
    // OPCJONALNY POPUP - SAM TELEFON
    // ==========================================
    if (type === "phone") {
      if (!phone) {
        return NextResponse.json(
          { success: false, error: "Brak numeru telefonu" },
          { status: 400 }
        );
      }

      const data = await resend.emails.send({
        from: "Wellfi Kontakt <onboarding@resend.dev>",
        to: "pawel.nogawka198@gmail.com",
        subject: "Wellfi: Nowa prośba o kontakt telefoniczny",
        html: `
          <h2>Nowa prośba o kontakt telefoniczny</h2>
          <p><strong>Numer telefonu:</strong> <a href="tel:${phone}">${phone}</a></p>
          <p>Klient zostawił numer przez popup na stronie Wellfi.</p>
        `,
      });

      if (NTFY_URL) {
        try {
          await fetch(NTFY_URL, {
            method: "POST",
            body: `Zostawił numer: ${phone}`,
            headers: {
              Title: "🚨 Wellfi POPUP: Nowy telefon!",
              Priority: "5",
              Tags: "telephone_receiver,warning",
            },
          });
        } catch (ntfyError) {
          console.error("Błąd wysyłania do ntfy (popup):", ntfyError);
        }
      }

      return NextResponse.json({ success: true, data });
    }

    // ==========================================
    // GŁÓWNY FORMULARZ KONTAKTOWY WELLFI
    // ==========================================
    if (!name || !email || !phone) {
      return NextResponse.json(
        { success: false, error: "Brak wymaganych pól formularza" },
        { status: 400 }
      );
    }

    const serviceNames = {
      "klasyczny-relaksacyjny": "Masaż klasyczny relaksacyjny",
      "aromaterapeutyczny": "Masaż aromaterapeutyczny",
      "ciepla-swieca": "Masaż ciepłą świecą",
      "kobido": "Masaż Kobido",
      "banka-chinska": "Masaż bańką chińską",
      "dla-par": "Masaż dla par",
    };

    const packageNames = {
      "1": "Pojedynczy masaż (1 wizyta)",
      "5": "Pakiet 5 masaży (-5%)",
      "10": "Pakiet 10 masaży (-10%)",
    };

    const readableService = serviceNames[service] || service || "Nie wybrano";
    const readablePackage =
      packageNames[massagePackage] || massagePackage || "Pojedynczy masaż (1 wizyta)";
    const readableCity = city?.trim() || "Nie podano";

    // 1. Wysyłka e-maila przez Resend
    const data = await resend.emails.send({
      from: "Wellfi Kontakt <onboarding@resend.dev>",
      to: "pawel.nogawka198@gmail.com",
      replyTo: email,
      subject: `Wellfi: ${readableService} – ${readableCity} (${name})`,
      html: `
        <h2>Nowe zgłoszenie ze strony Wellfi!</h2>
        <p><strong>Imię:</strong> ${name}</p>
        <p><strong>Miejscowość:</strong> ${readableCity}</p>
        <p><strong>Telefon:</strong> <a href="tel:${phone}">${phone}</a></p>
        <p><strong>Email:</strong> ${email}</p>
        <hr />
        <p><strong>Wybrany masaż:</strong> ${readableService}</p>
        <p><strong>Pakiet:</strong> ${readablePackage}</p>
        ${message ? `<p><strong>Wiadomość / Termin:</strong></p><p>${message}</p>` : ""}
      `,
    });

    // 2. Błyskawiczny głośny alarm na telefon przez ntfy
    if (NTFY_URL) {
      try {
        const ntfyMessage = `${readableCity} | ${readableService} (${readablePackage}) | Tel: ${phone}`;

        await fetch(NTFY_URL, {
          method: "POST",
          body: ntfyMessage,
          headers: {
            Title: `🌿 Wellfi: Nowy formularz od ${name}`,
            Priority: "5",
            Tags: "incoming_envelope,sparkles",
          },
        });
      } catch (ntfyError) {
        console.error("Błąd wysyłania do ntfy (formularz):", ntfyError);
      }
    }

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Błąd serwera:", error);

    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      {
        status: 500,
      }
    );
  }
}