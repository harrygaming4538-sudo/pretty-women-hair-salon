import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", salon: "Pretty Woman Hair & Beauty Salon" });
  });

  // AI Hair & Beauty Style Consultant endpoint
  app.post("/api/ai-consultant", async (req, res) => {
    try {
      const { hairType, hairLength, skinTone, desiredGoal, eventType, concerns, userQuery } = req.body;

      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        // High-quality smart response fallback if key isn't set yet
        return res.json({
          recommendation: `Based on your request for ${desiredGoal || 'a fresh new look'} (${hairType || 'normal'} hair, ${hairLength || 'medium'} length), we recommend a tailored approach! Consider our **Precision Cut & Finish** combined with a **Restorative Deep Conditioning Treatment** or a **Contemporary Balayage** for dimensional shine.`,
          suggestedServices: ["Precision Cutting & Finish", "Contemporary Colour & Full Head Gloss", "Deep Conditioning Moisture Mask"],
          careTips: [
            "Use a sulfate-free shampoo to preserve hair moisture and vibrant color.",
            "Apply a heat protectant spray prior to blow drying or hot iron styling.",
            "Schedule a regular trim every 6-8 weeks to keep ends healthy."
          ],
          suggestedColorPalette: ["Caramel Balayage", "Warm Honey Highlights", "Rich Chocolate Gloss"]
        });
      }

      const ai = new GoogleGenAI({ apiKey });

      const prompt = `You are the master AI Hair & Beauty Consultant for 'Pretty Woman Hair & Beauty Salon' in Manchester, UK.
User Profile:
- Hair Type: ${hairType || 'Not specified'}
- Hair Length: ${hairLength || 'Not specified'}
- Skin Tone: ${skinTone || 'Not specified'}
- Desired Goal / Style: ${desiredGoal || 'General Consultation'}
- Event Type: ${eventType || 'Everyday / General'}
- Hair/Skin Concerns: ${concerns ? concerns.join(', ') : 'None'}
- Custom Question: ${userQuery || 'What hair cut, treatment, or color is best suited for me?'}

Salon Services Offered:
- Precision Cutting & Finish (£35)
- New Haircut & Style Transformation (£45)
- Blow Dry & Styling (£25)
- Contemporary Colour & Full Head Gloss (£65)
- Balayage & Dimensional Highlights (£95)
- Root Touch-Up & Tone (£45)
- Keratin Smoothing Hair Treatment (£110)
- Deep Conditioning Moisture Mask (£20)
- Luxury Bridal Package (£220)
- Bridal Glam Makeup (£110)
- Party & Glam Makeup (£55)
- Deep Cleansing Facial Treatment (£45)
- Full Face Threading & Hot Wax (£18)
- Luxury Manicure & Pedicure Combo (£48)
- Advanced Laser Hair Removal Session (£60)

Provide a warm, expert, encouraging recommendation formatted as JSON:
{
  "recommendation": "Detailed 2-3 paragraph custom beauty & styling advice",
  "suggestedServices": ["Exact Service Name 1", "Exact Service Name 2"],
  "careTips": ["Tip 1", "Tip 2", "Tip 3"],
  "suggestedColorPalette": ["Shade 1", "Shade 2"]
}
Return ONLY raw valid JSON.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      const responseText = response.text || "";
      let jsonResult;
      try {
        const cleanJson = responseText.replace(/```json/gi, '').replace(/```/g, '').trim();
        jsonResult = JSON.parse(cleanJson);
      } catch (err) {
        jsonResult = {
          recommendation: responseText,
          suggestedServices: ["Precision Cutting & Finish", "Blow Dry & Styling"],
          careTips: ["Maintain hydration", "Use heat protectant", "Regular salon trims"],
          suggestedColorPalette: ["Warm Golden Brown", "Honey Blonde"]
        };
      }

      return res.json(jsonResult);
    } catch (error: any) {
      console.error("AI Consultant Error:", error);
      return res.status(500).json({
        error: "Failed to generate AI consultation",
        details: error.message
      });
    }
  });

  // Booking storage (In-Memory for current session, synced with client localStorage)
  const bookings: any[] = [];

  app.post("/api/booking", (req, res) => {
    try {
      const { serviceIds, serviceNames, totalPrice, totalDuration, stylistId, stylistName, date, time, clientName, clientPhone, clientEmail, specialNotes } = req.body;

      if (!clientName || !clientPhone || !date || !time) {
        return res.status(400).json({ error: "Missing required booking details (name, phone, date, time)" });
      }

      const randomCode = 'PW-' + Math.floor(100000 + Math.random() * 900000);

      const newAppointment = {
        id: 'apt-' + Date.now(),
        confirmationCode: randomCode,
        serviceIds: serviceIds || [],
        serviceNames: serviceNames || ['Haircut & Styling'],
        totalPrice: totalPrice || 35,
        totalDuration: totalDuration || 45,
        stylistId: stylistId || 'salma',
        stylistName: stylistName || 'Salma (Manager)',
        date,
        time,
        clientName,
        clientPhone,
        clientEmail: clientEmail || '',
        specialNotes: specialNotes || '',
        status: 'confirmed',
        createdAt: new Date().toISOString()
      };

      bookings.push(newAppointment);

      res.status(201).json({
        success: true,
        message: "Appointment confirmed successfully",
        appointment: newAppointment
      });
    } catch (err: any) {
      res.status(500).json({ error: "Booking creation failed", details: err.message });
    }
  });

  // Vite middleware in dev mode vs dist serving in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Pretty Woman Hair & Beauty Salon server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
