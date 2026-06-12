const { AIConversation } = require('../models/Misc');
const { sendSuccess } = require('../utils/response');

const ACADEMIC_RESPONSES = {
  math: "Great question about mathematics! Here's how to approach it: Start by identifying the key concepts involved, then apply the relevant formulas step by step. For Rwanda's REB curriculum, make sure you practice past papers from RNEC.",
  physics: "For Physics, remember to always include units in your answers. Newton's laws and kinematics are fundamental — ensure you understand how force, mass, and acceleration relate.",
  chemistry: "In Chemistry, the periodic table is your best friend. For organic compounds, learn functional groups systematically. Rwanda A-Level Chemistry focuses heavily on organic chemistry and electrochemistry.",
  biology: "Biology in Rwanda's curriculum covers cell biology, genetics, and ecology. Use diagrams to help memorize structures. Practice labeling diagrams for exam questions.",
  english: "For English, focus on grammar, comprehension, and essay writing. Use the PEEL structure (Point, Evidence, Explain, Link) for paragraphs in your essays.",
  default: "I'm your RwandaLearn Hub AI tutor! I can help you with any subject in Rwanda's secondary school curriculum including Mathematics, Physics, Chemistry, Biology, English, and more. What would you like to learn today? 🎓",
};

const getAIResponse = (message) => {
  const lower = message.toLowerCase();
  if (lower.includes('math') || lower.includes('algebra') || lower.includes('calculus')) return ACADEMIC_RESPONSES.math;
  if (lower.includes('physics') || lower.includes('force') || lower.includes('wave')) return ACADEMIC_RESPONSES.physics;
  if (lower.includes('chem') || lower.includes('organic') || lower.includes('element')) return ACADEMIC_RESPONSES.chemistry;
  if (lower.includes('bio') || lower.includes('cell') || lower.includes('gene')) return ACADEMIC_RESPONSES.biology;
  if (lower.includes('english') || lower.includes('grammar') || lower.includes('essay')) return ACADEMIC_RESPONSES.english;
  return ACADEMIC_RESPONSES.default;
};

exports.chat = async (req, res, next) => {
  try {
    const { message, conversationId } = req.body;
    if (!message?.trim()) return res.status(400).json({ success: false, message: 'Message is required' });

    const aiResponse = getAIResponse(message);

    let conversation;
    if (conversationId) {
      conversation = await AIConversation.findById(conversationId);
    }
    if (!conversation) {
      conversation = await AIConversation.create({ user: req.user._id, messages: [] });
    }

    conversation.messages.push({ role: 'user', content: message });
    conversation.messages.push({ role: 'assistant', content: aiResponse });
    await conversation.save();

    sendSuccess(res, { data: { conversationId: conversation._id, response: aiResponse, timestamp: new Date() } }, 'AI response generated');
  } catch (err) { next(err); }
};

exports.getHistory = async (req, res, next) => {
  try {
    const conversations = await AIConversation.find({ user: req.user._id }).sort('-updatedAt').limit(20);
    sendSuccess(res, { data: conversations, count: conversations.length });
  } catch (err) { next(err); }
};

exports.getConversation = async (req, res, next) => {
  try {
    const conv = await AIConversation.findOne({ _id: req.params.id, user: req.user._id });
    if (!conv) return res.status(404).json({ success: false, message: 'Conversation not found' });
    sendSuccess(res, { data: conv });
  } catch (err) { next(err); }
};
