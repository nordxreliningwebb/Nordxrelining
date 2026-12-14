import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    
    const type = formData.get('type') as string || 'kontakt';
    const name = formData.get('full-name') as string || formData.get('name') as string || 'Ej angivet';
    const rawEmail = (formData.get('email') as string || '').trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail);
    const email = rawEmail || 'Ej angivet';
    const phone = formData.get('phone') as string || 'Ej angivet';
    const address = (formData.get('address') as string || '').trim();
    const service = formData.get('service') as string || 'Ej angivet';
    const message = formData.get('message') as string || 'Inget meddelande';
    
    const file = formData.get('file-upload') as File | null;
    
    const attachments = [];
    
    if (file && file.size > 0) {
      const buffer = Buffer.from(await file.arrayBuffer());
      attachments.push({
        filename: file.name,
        content: buffer.toString('base64'),
      });
    }
    
    let htmlContent = '';
    let subject = `Ny förfrågan via hemsidan: ${service}`;
    
    if (type === 'offert') {
      subject = 'Ny offertförfrågan från Kalkylatorn';
      htmlContent = `
        <h2>Ny offertförfrågan från Kalkylatorn</h2>
        <p><strong>Namn:</strong> ${name}</p>
        <p><strong>E-post:</strong> ${email}</p>
        <p><strong>Telefon:</strong> ${phone}</p>
        <hr/>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `;
    } else if (type === 'akut' || type === 'rorspolning') {
      const label = type === 'akut' ? 'Akut stopp i avlopp' : 'Rörspolning';
      subject = type === 'akut'
        ? `AKUT FÖRFRÅGAN via hemsidan (${address || name})`
        : `Ny förfrågan via hemsidan: Rörspolning`;
      htmlContent = `
        <h2>Ny förfrågan: ${label}</h2>
        <p><strong>Namn:</strong> ${name}</p>
        <p><strong>Telefon:</strong> ${phone}</p>
        ${address ? `<p><strong>Adress / Ort:</strong> ${address}</p>` : ''}
        ${isValidEmail ? `<p><strong>E-post:</strong> ${email}</p>` : ''}
        <p><strong>Beskrivning:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `;
    } else {
      htmlContent = `
        <h2>Ny förfrågan från kontaktformuläret</h2>
        <p><strong>Namn:</strong> ${name}</p>
        <p><strong>E-post:</strong> ${email}</p>
        <p><strong>Telefon:</strong> ${phone}</p>
        <p><strong>Tjänst:</strong> ${service}</p>
        <p><strong>Meddelande:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `;
    }
    
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`
      },
      body: JSON.stringify({
        from: 'info@nordxrelining.se',
        to: ['info@nordxrelining.se'],
        ...(isValidEmail ? { reply_to: rawEmail } : {}),
        subject,
        html: htmlContent,
        attachments: attachments.length > 0 ? attachments : undefined,
      })
    });
    
    if (!resendRes.ok) {
        const errorData = await resendRes.text();
        console.error('Resend API error:', errorData);
        return NextResponse.json({ error: 'Kunde inte skicka meddelandet' }, { status: resendRes.status });
    }
    
    const data = await resendRes.json();
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json({ error: 'Något gick fel internt' }, { status: 500 });
  }
}
