# ResumeAI - ATS Resume Optimizer & Builder

A powerful AI-powered resume optimization platform that helps job seekers create ATS-friendly resumes and optimize them for specific job descriptions using Google's Gemini AI.

## 🚀 Features

### 1. ATS Score Checker

- Upload resume (PDF, DOCX, TXT)
- Get instant ATS compatibility score (0-100)
- Detailed category breakdown (Formatting, Keywords, Content, Structure)
- Critical issues, warnings, and suggestions
- Keyword analysis (found vs missing)

### 2. Job-Specific Resume Builder

- Upload existing resume
- Paste job description
- AI-powered job match analysis
- Get targeted optimization suggestions
- Real-time keyword matching
- Skills and experience gap analysis

## 🛠️ Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** Shadcn/ui
- **AI:** Google Gemini API
- **PDF Parsing:** pdf-parse
- **DOCX Parsing:** mammoth

## 📋 Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

## 🔧 Installation

### Step 1: Create Next.js Project

```bash
npx create-next-app@latest resume-ats-optimizer
```

**Configuration options:**

- TypeScript: ✅ Yes
- ESLint: ✅ Yes
- Tailwind CSS: ✅ Yes
- `src/` directory: ❌ No
- App Router: ✅ Yes
- Import alias: ✅ Yes (@/\*)

### Step 2: Navigate to Project

```bash
cd resume-ats-optimizer
```

### Step 3: Install Core Dependencies

```bash
npm install @google/generative-ai pdf-parse mammoth lucide-react class-variance-authority clsx tailwind-merge
```

### Step 4: Setup Shadcn UI

```bash
# Initialize Shadcn
npx shadcn-ui@latest init
```

When prompted, use these settings:

- Style: Default
- Base color: Slate
- CSS variables: Yes

### Step 5: Install Shadcn Components

```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add input
npx shadcn-ui@latest add textarea
npx shadcn-ui@latest add progress
npx shadcn-ui@latest add tabs
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add alert
npx shadcn-ui@latest add dropdown-menu
npx shadcn-ui@latest add label
```

### Step 6: Environment Variables

Create `.env.local` in the project root:

```bash
GEMINI_API_KEY=your_gemini_api_key_here
```

**Get your API key:**

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Copy and paste it into `.env.local`

## 📁 Project Structure

After setup, your project structure should look like this:

```
resume-ats-optimizer/
├── app/
│   ├── api/
│   │   ├── analyze-resume/
│   │   │   └── route.ts
│   │   ├── optimize-resume/
│   │   │   └── route.ts
│   │   └── parse-resume/
│   │       └── route.ts
│   ├── ats-checker/
│   │   └── page.tsx
│   ├── resume-builder/
│   │   └── page.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ui/                    # Shadcn components
│   ├── shared/
│   │   ├── FileUpload.tsx
│   │   ├── LoadingSpinner.tsx
│   │   └── ScoreCircle.tsx
│   ├── ats-checker/
│   │   ├── CategoryBreakdown.tsx
│   │   ├── IssuesList.tsx
│   │   └── KeywordAnalysis.tsx
│   └── resume-builder/
│       ├── JobDescriptionInput.tsx
│       ├── MatchScoreCard.tsx
│       └── SuggestionsPanel.tsx
├── lib/
│   ├── gemini.ts
│   ├── pdf-parser.ts
│   └── utils.ts
├── types/
│   └── index.ts
├── .env.local
├── package.json
└── tsconfig.json
```

## 🚀 Running the Application

### Development Mode

```bash
npm run dev
```

Visit: [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

## 📖 Usage Guide

### 1. ATS Score Checker

1. Navigate to "ATS Checker" from the homepage
2. Upload your resume (PDF, DOCX, or TXT)
3. Wait for AI analysis (15-30 seconds)
4. Review your ATS score and feedback
5. Check category breakdowns
6. Review critical issues and suggestions

### 2. Resume Builder

1. Navigate to "Resume Builder" from the homepage
2. Upload your existing resume
3. Paste the job description for the position
4. Wait for AI optimization (20-45 seconds)
5. Review job match score
6. Apply suggested improvements
7. Download optimized resume

## 🔑 Key Features Explained

### ATS Analysis Categories

1. **Formatting (0-100)**

   - ATS-friendly structure
   - No tables, columns, or complex layouts
   - Standard section headers
   - Compatible fonts and styling

2. **Keywords (0-100)**

   - Relevant industry keywords
   - Job-specific terms
   - Action verbs
   - Technical skills

3. **Content (0-100)**

   - Quantifiable achievements
   - Impact statements
   - Professional language
   - Completeness

4. **Structure (0-100)**
   - Logical organization
   - Section ordering
   - Information hierarchy
   - Readability

### Job Match Analysis

- **Overall Match Score:** How well your resume fits the job
- **Keywords Match:** Percentage of job keywords in resume
- **Skills Match:** Required vs. your skills
- **Experience Match:** Relevance of work history

## 🎨 Customization

### Change Color Theme

Edit `app/globals.css` to customize the color scheme:

```css
:root {
  --primary: 221.2 83.2% 53.3%; /* Blue-600 */
  --secondary: 280 100% 70%; /* Purple-500 */
}
```

### Modify AI Prompts

Edit `lib/gemini.ts` to customize AI behavior:

```typescript
// Adjust generation parameters
generationConfig: {
  temperature: 0.7,  // Creativity (0-1)
  topP: 0.95,        // Diversity
  maxOutputTokens: 8192,
}
```

## 🐛 Troubleshooting

### PDF Parsing Issues

If PDFs aren't parsing correctly:

```bash
npm install --save-dev @types/pdf-parse
```

### Gemini API Errors

**Error: "API key not valid"**

- Check `.env.local` file exists
- Verify API key is correct
- Restart development server

**Error: "Rate limit exceeded"**

- Gemini has free tier limits
- Wait a few minutes before retrying
- Consider upgrading to paid tier

### Build Errors

**Module not found:**

```bash
npm install
npm run build
```

**Type errors:**

```bash
npm install --save-dev typescript @types/node @types/react
```

## 📊 API Endpoints

### POST /api/parse-resume

Upload and parse resume file

**Body:** `FormData` with `file`

**Response:**

```json
{
  "success": true,
  "data": {
    "rawText": "...",
    "sections": {...},
    "email": "...",
    "phone": "..."
  }
}
```

### POST /api/analyze-resume

Get ATS score and analysis

**Body:**

```json
{
  "resumeText": "..."
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "score": {...},
    "criticalIssues": [...],
    "warnings": [...],
    "suggestions": [...]
  }
}
```

### POST /api/optimize-resume

Optimize for job description

**Body:**

```json
{
  "resumeText": "...",
  "jobDescription": "..."
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "suggestions": [...],
    "jobMatch": {...},
    "improvementSummary": "..."
  }
}
```

## 🔒 Security & Privacy

- Resume files are not stored permanently
- Processing happens in real-time
- Data sent to Gemini API for analysis only
- No user tracking or analytics
- Environment variables for sensitive keys

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Add environment variables in Vercel dashboard.

### Other Platforms

Compatible with:

- Netlify
- Railway
- AWS Amplify
- DigitalOcean App Platform

## 📝 Future Enhancements

- [ ] User authentication
- [ ] Resume history storage
- [ ] Multiple resume templates
- [ ] Cover letter generation
- [ ] LinkedIn import
- [ ] Job board integration
- [ ] Interview prep suggestions
- [ ] Chrome extension

## 🤝 Contributing

Contributions welcome! Feel free to:

- Report bugs
- Suggest features
- Submit pull requests

## 📄 License

MIT License - feel free to use for personal or commercial projects.

## 🙏 Acknowledgments

- Google Gemini AI for analysis
- Shadcn/ui for components
- Next.js team for the framework
- Tailwind CSS for styling

## 📧 Support

For issues or questions:

- Check troubleshooting section
- Review API documentation
- Open GitHub issue

---

**Built with ❤️ using Next.js and Gemini AI**
