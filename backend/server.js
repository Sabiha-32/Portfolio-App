import express from "express";
import cors from "cors";
import { z } from "zod";

const app = express();

app.use(cors());
app.use(express.json());

const leadSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.email("Valid email is required"),
  message: z.string().min(1, "Message is required")
});

const leads = [];

app.post("/api/leads", (req, res) => {
  const result = leadSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: result.error.issues[0].message
    });
  }

  const lead = {
    id: Date.now(),
    ...result.data,
    status: "new"
  };

  leads.push(lead);

  res.status(201).json({
    success: true,
    message: "Lead saved successfully",
    data: lead
  });
});

app.get("/api/leads", (req, res) => {
  res.json({
    success: true,
    data: leads
  });
});

app.listen(3000, () => {
  console.log("Backend running at http://localhost:3000");
});