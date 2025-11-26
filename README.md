# 🌱 EcoMon Guardian

AI-powered Pokémon-inspired digital companion that evolves through real-world sustainability actions.

![EcoMon Guardian Banner](https://via.placeholder.com/1200x400/10B981/FFFFFF?text=EcoMon+Guardian)

## 🎯 Features

- **🥚 EcoMon Companion**: Adopt a digital eco-creature (Plant, Water, or Tech type) that evolves based on your actions
- **💬 AI Chat**: Chat with your EcoMon using Google Gemini AI for eco-tips and education
- **🧠 Daily Quiz**: AI-generated eco-knowledge quizzes (once per day, 5 questions, 60 seconds)
- **📸 Proof Verification**: Upload photos of eco-actions for AI verification and bonus points
- **✨ Evolution System**: Watch your EcoMon evolve through 3 stages as you progress
- **🎯 Daily Quests**: Complete eco-friendly tasks for points and rewards
- **🛒 EcoStore**: Redeem points for accessories, cosmetics, and real-world impact
- **🏆 Leaderboard**: Compete with other eco-guardians globally
- **🏅 Badges**: Earn achievements for your eco-accomplishments

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Google Gemini API key (optional, app works with mock responses)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/ecomon-guardian.git
cd ecomon-guardian
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Add your Gemini API key to `.env`:
```env
GEMINI_API_KEY=your_api_key_here
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎮 How It Works

1. **Create Your EcoMon**: Choose a name and type (Plant 🌱, Water 💧, or Tech ⚡)
2. **Complete Daily Quests**: Take eco-friendly actions in your daily life
3. **Upload Proof**: Photograph your eco-actions for AI verification
4. **Take Quizzes**: Test your eco-knowledge daily (5 questions, 20 pts each)
5. **Chat & Learn**: Ask your EcoMon for eco-tips and advice
6. **Evolve**: Meet evolution requirements to transform your EcoMon

### Evolution Requirements

| Stage | Points | Streak | Proofs |
|-------|--------|--------|--------|
| 1 → 2 | 500    | 7 days | 10     |
| 2 → 3 | 2000   | 30 days| 50     |

## 🎨 EcoMon Types

| Type | Stage 1 | Stage 2 | Stage 3 |
|------|---------|---------|---------|
| Plant | 🌱 Sproutling | 🌿 Florakin | 🌳 Forest Guardian |
| Water | 💧 Droplet | 🌊 Tidalin | 🐋 Ocean Keeper |
| Tech | ⚡ Sparkbit | 🔋 Voltakin | 🤖 Urban Sage |

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State Management**: Zustand
- **AI**: Google Gemini API
- **UI Components**: Radix UI
- **Database**: Prisma (PostgreSQL)

## 📁 Project Structure

```
├── app/                 # Next.js App Router pages
│   ├── api/            # API routes
│   ├── dashboard/      # Main dashboard
│   ├── chat/           # AI chat interface
│   ├── quiz/           # Daily quiz
│   ├── upload/         # Proof upload
│   ├── evolution/      # Evolution center
│   ├── store/          # EcoStore
│   ├── leaderboard/    # Rankings
│   ├── badges/         # Achievements
│   └── quests/         # Daily quests
├── components/          # React components
├── lib/                # Utility functions
├── stores/             # Zustand stores
├── types/              # TypeScript types
├── hooks/              # Custom hooks
└── prisma/             # Database schema
```

## 🔧 Configuration

### Quiz System
- One quiz per day per user
- 5 AI-generated questions
- 60-second time limit
- 20 points per correct answer (max 100/day)

### Points System
| Activity | Points |
|----------|--------|
| Quiz (per question) | 20 |
| Proof verified (high) | 50 |
| Proof verified (medium) | 30 |
| Quest completion | 30-50 |
| Chat interaction | 2-5 |

## 🌍 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Google Gemini API key | Optional* |
| `NEXT_PUBLIC_APP_URL` | Application URL | No |
| `DATABASE_URL` | PostgreSQL connection string | Optional |

*App works with mock responses if not provided

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 💚 Made with Love for the Planet

EcoMon Guardian is designed to make sustainability fun and engaging. Every small action counts towards a greener future!

---

**Start your eco-journey today! 🌱**
