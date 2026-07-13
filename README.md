# Pathfinder 🚀

Pathfinder is a premium, AI-powered career coach designed specifically for Indian engineering students. Built with Next.js 14 and Groq's high-speed LLaMA models, Pathfinder deeply analyzes a student's profile, resume, budget, and goals to provide a data-grounded trajectory comparison: **Entering the Workforce** vs. **Pursuing a Master's degree**.

![Dashboard Preview](https://via.placeholder.com/1200x600.png?text=Pathfinder+Dashboard)

## Features

- **Brutal & Honest Verdicts**: AI-driven analysis determining whether you should get a job right now or invest in an MS/M.Tech.
- **Financial Projections**: Compares 3-year cumulative workforce earnings vs. MS degree tuition costs and break-even points, calibrated for the Indian context (INR).
- **Profile Audits**: Highlights critical blindspots in your resume/SOP and provides tactical, actionable fixes to improve your competitiveness.
- **University & Scholarship Matching**: Recommends top university programs and scholarships based strictly on your available budget and target field.
- **Smart Timelines**: Generates a personalized month-by-month action plan (e.g., GRE prep, LOR collection).
- **PDF Uploads**: Seamlessly upload your Resume or Statement of Purpose (SOP) as a PDF; Pathfinder extracts the text locally before sending it to the AI.
- **Premium Dark Mode UI**: A stunning, glassmorphism-inspired interface built with Tailwind CSS, `shadcn/ui`, and `framer-motion`.

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **AI Model**: [Groq](https://groq.com/) (`llama-3.3-70b-versatile`)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **PDF Parsing**: `pdf2json`

## Getting Started

### Prerequisites
- Node.js 18+ 
- A free [Groq API Key](https://console.groq.com/keys)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Sanavi05/pathfinder.git
   cd pathfinder
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env.local` file in the root directory and add your Groq API key:
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Demo Profiles

Not sure what to type? You can find sample profiles in the `data/demo-profiles/` directory:
- `high-gpa-research.txt`: High CGPA, research-oriented, good budget.
- `average-gpa-startup.txt`: Average CGPA, highly skilled in development, low budget.
- `low-budget-scholarship.txt`: Good CGPA, extremely low budget, looking for full funding.

You can upload these as PDFs or copy-paste their text directly into the Pathfinder app to see how the AI dynamically adapts!

## License
MIT License
