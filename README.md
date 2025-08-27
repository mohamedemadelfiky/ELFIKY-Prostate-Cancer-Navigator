# EAU 2025 Prostate Cancer Management Tool

A comprehensive clinical decision support system based on the European Association of Urology (EAU) 2025 Prostate Cancer Guidelines. This web application provides evidence-based calculators and management recommendations for prostate cancer care.

## 🚀 Features

### Core Calculators
- **Patient Information Management** - Demographics and ECOG performance status
- **Risk Stratification Calculator** - PSA, ISUP grade, T-stage, nodal status, and genomic factors
- **Life Expectancy Calculator** - Age, ECOG, and Charlson Comorbidity Index
- **PSA Doubling Time Calculator** - Interactive charts with Chart.js visualization

### Clinical Management Tools
- **Automatic Management Generator** - Evidence-based recommendations linked to patient data
- **CRPC Management** - Expandable sections for nmCRPC and mCRPC with detailed protocols
- **Recurrence Management** - Biochemical and clinical recurrence pathways
- **Metastatic PCa Management** - Work-up, mHSPC, mCRPC, and supportive care protocols

### Additional Features
- **PDF Export/Print** - Generate comprehensive patient reports
- **Case Management** - Save/Load/Delete patient cases (localStorage)
- **Responsive Design** - Mobile-friendly interface with touch support
- **Light/Dark Mode** - Theme switching with preference persistence
- **CDN Stable** - Optimized loading with deferred scripts

## 🛠️ Technology Stack

- **Frontend**: React 18 with Vite
- **UI Components**: shadcn/ui with Tailwind CSS
- **Icons**: Lucide React
- **Charts**: Chart.js with react-chartjs-2
- **Styling**: Tailwind CSS with CSS variables
- **Build Tool**: Vite
- **Package Manager**: pnpm

## 📋 Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm
- Modern web browser

## 🚀 Quick Start

### Local Development

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd prostate-cancer-app
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Start development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Production Build

```bash
pnpm build
# or
npm run build
```

The built files will be in the `dist/` directory.

## 🌐 Deployment

### Deploy to Netlify

#### Option 1: Drag & Drop (Quickest)
1. Run `npm run build` to create the `dist` folder
2. Go to [Netlify](https://netlify.com)
3. Drag and drop the `dist` folder to Netlify's deploy area
4. Your site will be live instantly!

#### Option 2: Git Integration (Recommended)
1. Push your code to GitHub
2. Connect your GitHub repository to Netlify
3. Set build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. Deploy automatically on every push

#### Option 3: Netlify CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build the project
npm run build

# Deploy to Netlify
netlify deploy --prod --dir=dist
```

### Deploy to GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/prostate-cancer-app",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

### Deploy to Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel --prod
   ```

## 📁 Project Structure

```
prostate-cancer-app/
├── public/                 # Static assets
├── src/
│   ├── components/        # React components
│   │   ├── ui/           # shadcn/ui components
│   │   ├── PatientInfo.jsx
│   │   ├── RiskStratification.jsx
│   │   ├── LifeExpectancy.jsx
│   │   ├── PSADoubling.jsx
│   │   ├── ManagementGenerator.jsx
│   │   ├── CRPCSection.jsx
│   │   ├── RecurrenceSection.jsx
│   │   ├── MetastaticSection.jsx
│   │   ├── CaseManager.jsx
│   │   └── PDFExporter.jsx
│   ├── lib/              # Utility functions
│   ├── App.jsx           # Main application
│   ├── App.css           # Global styles
│   ├── index.css         # Tailwind imports
│   └── main.jsx          # Entry point
├── dist/                 # Built files (after npm run build)
├── netlify.toml          # Netlify configuration
├── package.json          # Dependencies and scripts
└── README.md            # This file
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_APP_TITLE="EAU 2025 Prostate Cancer Tool"
VITE_APP_VERSION="1.0.0"
```

### Netlify Configuration

The `netlify.toml` file includes:
- Build settings
- Redirect rules
- Header configurations
- Performance optimizations

## 📊 EAU 2025 Guidelines Implementation

This tool implements the following EAU 2025 recommendations:

### Risk Stratification
- **Low Risk**: PSA <10, ISUP 1, cT1-2a
- **Intermediate Risk**: PSA 10-20, ISUP 2-3, cT2b-2c
- **High Risk**: PSA >20, ISUP 4-5, cT3-4
- **Very High Risk**: Multiple high-risk factors

### Life Expectancy Factors
- Age-based mortality tables
- ECOG performance status impact
- Charlson Comorbidity Index scoring

### Management Algorithms
- Active surveillance criteria
- Treatment selection algorithms
- Follow-up protocols
- Recurrence management pathways

## 🎯 Usage Guidelines

### Patient Information
1. Enter basic demographics (Name, ID, Age)
2. Select ECOG performance status (0-4)
3. Data syncs automatically with other calculators

### Risk Assessment
1. Input PSA level with ranges and explanations
2. Select ISUP grade group (1-5) with histological details
3. Choose clinical T-stage with examination findings
4. Specify nodal status (N0, N1) with imaging criteria
5. Add genomic testing results if available

### Life Expectancy
1. Age automatically synced from patient info
2. ECOG status carried forward
3. Select Charlson score based on comorbidities
4. Calculate estimated life expectancy

### PSA Kinetics
1. Add multiple PSA values with dates
2. Automatic doubling time calculation
3. Interactive Chart.js visualization
4. Trend analysis and interpretation

## 🔒 Privacy & Security

- **Local Storage Only**: All patient data stored locally in browser
- **No Server Communication**: No patient data transmitted to external servers
- **HIPAA Considerations**: Suitable for clinical use with proper IT policies
- **Data Export**: PDF generation happens client-side

## 📱 Mobile Support

- Responsive design for tablets and smartphones
- Touch-friendly interface elements
- Optimized navigation for small screens
- Progressive Web App (PWA) ready

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ⚠️ Medical Disclaimer

This tool is for educational and clinical decision support purposes only. It should not replace clinical judgment, multidisciplinary consultation, or patient preferences. Always follow institutional protocols and guidelines. The developers assume no responsibility for clinical decisions made using this tool.

## 📞 Support

For technical issues or feature requests:
- Create an issue on GitHub
- Contact the development team
- Review the EAU 2025 Guidelines for clinical questions

## 🔄 Updates

This tool will be updated to reflect:
- New EAU guideline releases
- Bug fixes and performance improvements
- User feedback and feature requests
- Security updates

---

**Built with ❤️ for the urological community**

*Based on EAU-EANM-ESTRO-ESUR-ISUP-SIOG Guidelines on Prostate Cancer 2025*

