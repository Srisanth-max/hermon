import React, { useState, useEffect, useRef } from 'react';
import { 
  Music, 
  Heart, 
  Grid, 
  ChevronLeft, 
  Play, 
  Pause,
  SkipForward,
  SkipBack,
  Search, 
  Share2,
  Video,
  Link as LinkIcon,
  ChevronDown,
  Loader2,
  Maximize,
  Minimize,
  Instagram,
  Facebook,
  Youtube,
  MapPin,
  User,
  LogOut,
  Mail,
  Lock,
  ArrowRight,
  AlertCircle,
  Shield,
  Users,
  Image as ImageIcon,
  CheckCircle,
  Clock,
  X,
  BookOpen,
  Sun,
  Languages,
  Check,
  Upload,
  Download,
  PenTool,
  Plus,
  FileText,
  Sparkles,
  Trash2,
  Edit2,
  Save
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

import TeluguGrid from './components/TeluguGrid';
import Loading from './components/Loading';
import { MOCK_LYRICS, MOCK_SONGS, TRANSLATIONS, TELUGU_GRID } from './constants';
import { Lyric, Song, Tab } from './types';

// Site Logo (Updated by user)
const LOGO_URL = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgxA0hKD90ukHy8zDO4VCdgWj6iBwkUTJgyf8d_4T_4hkvtW3jJ-lfyaJAu4QOfQ0w-5akTn59x31eqgGCTu6WtVpPCqMVNs-sMiRRGaAfLmJjyRZfVZ3sTUD6SjrNmgB0BqRjw56I7E5QS-kn-LujGg57yd9n3rkTkC1JvaYm_CKct7RMk1uMZvRSao70/s717/IMG_20251214_193851.jpg";

// Previous Footer Logo
const FOOTER_LOGO_URL = "https://blogger.googleusercontent.com/img/a/AVvXsEiF89qQr7IBErGuO1Cz3_5rlL8wGcSPmL8U7L6dwhr8OivN-tujDPFfMbAz_Z9GsQ5AIG9C1iqLklMBi4P99O1V3ADD68pTL6KKoxrwiFPXLW5ZOQ1nvjCXIW6AoOYFwnyRJia9kSUQLbNzPl6Ly2IMWzuz1iveMdv14lgBBCVB2VKHnfzysb9uvOzuoHc";

const App: React.FC = () => {
  // Auth State
  const [user, setUser] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [isLoginLoading, setIsLoginLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [isExiting, setIsExiting] = useState(false); // New State for Exit Animation

  // App Data State (Lyrics & Songs)
  const [lyrics, setLyrics] = useState<Lyric[]>([]);
  const [songs, setSongs] = useState<Song[]>([]);

  // App State
  const [viewMode, setViewMode] = useState<'MELODIES' | 'BIBLE'>('MELODIES');
  const [rippleActive, setRippleActive] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>(Tab.LYRICS);
  const [selectedChar, setSelectedChar] = useState<string | null>(null);
  const [selectedLyric, setSelectedLyric] = useState<Lyric | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Toast State
  const [showCopyToast, setShowCopyToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const [showSocials, setShowSocials] = useState<boolean>(false);
  const [showAdminDashboard, setShowAdminDashboard] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState(false);

  // Bible State
  const [isBibleFullscreen, setIsBibleFullscreen] = useState(false);
  const lastTapRef = useRef<number>(0);

  // Language State
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('English');

  // Lyric View Language State
  const [lyricViewLang, setLyricViewLang] = useState<'TELUGU' | 'ENGLISH'>('TELUGU');

  // Daily Promise State
  const [showDailyPromise, setShowDailyPromise] = useState<boolean>(false);
  const [dailyPromiseImage, setDailyPromiseImage] = useState<string | null>(null);
  
  // Admin Dashboard State
  const [adminTab, setAdminTab] = useState<'LYRICS' | 'VIDEOS' | 'SETTINGS'>('LYRICS');
  const [adminDailyImageInput, setAdminDailyImageInput] = useState('');
  const [registeredUsers, setRegisteredUsers] = useState<any[]>([]);

  // Admin Lyric Form State
  const [editingLyricId, setEditingLyricId] = useState<string | null>(null);
  const [newLyricTitleEn, setNewLyricTitleEn] = useState('');
  const [newLyricTitleTe, setNewLyricTitleTe] = useState('');
  const [newLyricContent, setNewLyricContent] = useState('');
  const [newLyricLetter, setNewLyricLetter] = useState('అ');
  const [isAiGenerating, setIsAiGenerating] = useState(false);

  // Admin Video Form State
  const [editingSongId, setEditingSongId] = useState<string | null>(null);
  const [newVideoTitle, setNewVideoTitle] = useState('');
  const [newVideoArtist, setNewVideoArtist] = useState('');
  const [newVideoUrl, setNewVideoUrl] = useState('');
  
  // Player State
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isPlayerOpen, setIsPlayerOpen] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0); 
  const [isBuffering, setIsBuffering] = useState<boolean>(false);
  const [isScrubbing, setIsScrubbing] = useState<boolean>(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  
  const contentRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const youtubePlayerRef = useRef<HTMLIFrameElement>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const playerWrapperRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Helper function for translations
  const t = (key: string) => {
    return TRANSLATIONS[currentLanguage]?.[key] || TRANSLATIONS['English'][key] || key;
  };

  // Constants for Admins
  const ADMINS = [
    { email: 'spideysrisanth@gmail.com', pass: 'srisanth1010' },
    { email: 'sateesh@gmail.com', pass: 'hermonprayerhall' }
  ];

  // Show Toast Helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setShowCopyToast(true);
    setTimeout(() => setShowCopyToast(false), 3000);
  };

  // Check for logged in user on mount and Initialize Data
  useEffect(() => {
    const savedUser = localStorage.getItem('hermon_user_session');
    const savedFavs = localStorage.getItem('hermon_favorites');
    const savedIsAdmin = localStorage.getItem('hermon_is_admin') === 'true';
    const savedLang = localStorage.getItem('hermon_language');
    
    // Load Lyrics from DB or Mocks
    const savedLyrics = localStorage.getItem('hermon_all_lyrics_db');
    if (savedLyrics) {
      setLyrics(JSON.parse(savedLyrics));
    } else {
      setLyrics(MOCK_LYRICS);
      localStorage.setItem('hermon_all_lyrics_db', JSON.stringify(MOCK_LYRICS));
    }

    // Load Songs from DB or Mocks
    const savedSongs = localStorage.getItem('hermon_all_songs_db');
    if (savedSongs) {
      setSongs(JSON.parse(savedSongs));
    } else {
      setSongs(MOCK_SONGS);
      localStorage.setItem('hermon_all_songs_db', JSON.stringify(MOCK_SONGS));
    }
    
    // Initial Praise the Lord message on open
    setTimeout(() => {
       showToast("Praise the Lord");
    }, 1000);

    if (savedUser) {
      setUser(savedUser);
      setIsAdmin(savedIsAdmin);
      checkDailyPromise();
      // Ensure we open directly to Melodies
      setViewMode('MELODIES'); 
    }
    
    if (savedFavs) {
      setFavorites(JSON.parse(savedFavs));
    }

    if (savedLang) {
      setCurrentLanguage(savedLang);
    }

    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Effect to load admin data if user is admin (e.g. on page refresh or login)
  useEffect(() => {
    if (isAdmin) {
       const usersDb = JSON.parse(localStorage.getItem('hermon_users_db') || '{}');
       const usersList = Object.values(usersDb);
       setRegisteredUsers(usersList);
       
       const currentImage = localStorage.getItem('hermon_daily_promise_url') || '';
       setAdminDailyImageInput(currentImage);
    }
  }, [isAdmin]);

  // Helper to detect YouTube ID
  const getYouTubeId = (url: string) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const checkDailyPromise = () => {
    const now = new Date();
    const hour = now.getHours();
    
    // Always load the image if it exists
    const savedPromiseUrl = localStorage.getItem('hermon_daily_promise_url');
    if (savedPromiseUrl) {
       setDailyPromiseImage(savedPromiseUrl);
    }
    
    // If checking auto-popup (login flow), strict time check
    if (hour < 6 || hour >= 21) {
      return;
    }

    const lastViewed = localStorage.getItem('hermon_daily_promise_last_seen');
    const todayStr = now.toDateString();

    if (lastViewed !== todayStr && savedPromiseUrl) {
       setShowDailyPromise(true);
    }
  };

  const closeDailyPromise = () => {
    setShowDailyPromise(false);
    localStorage.setItem('hermon_daily_promise_last_seen', new Date().toDateString());
  };

  const handleLanguageChange = (lang: string) => {
    setCurrentLanguage(lang);
    localStorage.setItem('hermon_language', lang);
    setShowLanguageModal(false);
    setIsLoading(true);
    // Simulate reloading/translating effect
    setTimeout(() => setIsLoading(false), 800);
  };

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    if (!emailInput || !passwordInput || (isRegistering && !nameInput)) {
      setAuthError('Please fill in all fields.');
      return;
    }

    setIsLoginLoading(true);

    setTimeout(() => {
      // 1. Check for Admin Login FIRST
      const adminAccount = ADMINS.find(a => a.email.toLowerCase() === emailInput.toLowerCase());
      
      if (adminAccount) {
         if (adminAccount.pass === passwordInput) {
            // Admin Success
            const adminName = adminAccount.email.includes('srisanth') ? 'Srisanth (Admin)' : 'Sateesh (Admin)';
            localStorage.setItem('hermon_user_session', adminName);
            localStorage.setItem('hermon_is_admin', 'true');
            setUser(adminName);
            setIsAdmin(true);
            setIsLoginLoading(false);
            checkDailyPromise();
            return;
         } else {
            setAuthError('Invalid admin password.');
            setIsLoginLoading(false);
            return;
         }
      }

      // 2. Regular User Logic
      const usersDb = JSON.parse(localStorage.getItem('hermon_users_db') || '{}');

      if (isRegistering) {
        // Registration Logic
        if (usersDb[emailInput]) {
          setAuthError('Account already exists. Please login.');
          setIsLoginLoading(false);
          return;
        }

        // Create new user
        const newUser = {
          name: nameInput,
          email: emailInput,
          password: passwordInput,
          joined: new Date().toLocaleDateString()
        };

        // Save to DB
        usersDb[emailInput] = newUser;
        localStorage.setItem('hermon_users_db', JSON.stringify(usersDb));

        // Create Session
        localStorage.setItem('hermon_user_session', nameInput);
        localStorage.setItem('hermon_is_admin', 'false');
        setUser(nameInput);
        setIsAdmin(false);
        checkDailyPromise();
      } else {
        // Login Logic
        const existingUser = usersDb[emailInput];

        if (!existingUser || existingUser.password !== passwordInput) {
          setAuthError('Invalid email or password.');
          setIsLoginLoading(false);
          return;
        }

        // Create Session
        localStorage.setItem('hermon_user_session', existingUser.name);
        localStorage.setItem('hermon_is_admin', 'false');
        setUser(existingUser.name);
        setIsAdmin(false);
        checkDailyPromise();
      }
      
      setIsLoginLoading(false);
    }, 1500);
  };

  const handleLogout = () => {
    setIsExiting(true);
    
    // Play a subtle sound if possible, or just wait for animation
    setTimeout(() => {
      localStorage.removeItem('hermon_user_session');
      localStorage.removeItem('hermon_is_admin');
      setUser(null);
      setIsAdmin(false);
      setEmailInput('');
      setPasswordInput('');
      setNameInput('');
      setActiveTab(Tab.LYRICS);
      setShowAdminDashboard(false);
      setIsExiting(false);
      // Optional: Reset view mode
      setViewMode('MELODIES');
    }, 4000); // 4 seconds for the grand animation
  };

  const handleViewSwitch = () => {
     setRippleActive(true);
     // Wait for ripple animation
     setTimeout(() => {
        setRippleActive(false);
     }, 600);
     
     // Smooth transition logic
     const nextMode = viewMode === 'MELODIES' ? 'BIBLE' : 'MELODIES';
     setViewMode(nextMode);
  };

  const loadAdminData = () => {
     // Load users
     const usersDb = JSON.parse(localStorage.getItem('hermon_users_db') || '{}');
     const usersList = Object.values(usersDb);
     setRegisteredUsers(usersList);

     // Load current daily image
     const currentImage = localStorage.getItem('hermon_daily_promise_url') || '';
     setAdminDailyImageInput(currentImage);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check file size (limit to 2MB for localStorage safety)
      if (file.size > 2 * 1024 * 1024) {
         alert("File is too large. Please select an image under 2MB.");
         return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setAdminDailyImageInput(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const saveDailyPromise = () => {
     if (!adminDailyImageInput) return;
     
     localStorage.setItem('hermon_daily_promise_url', adminDailyImageInput);
     setDailyPromiseImage(adminDailyImageInput); 
     showToast("Saved Successfully"); 
     
     // Show preview immediately
     setShowDailyPromise(true);
  };

  // Gemini AI Integration for Transliteration
  const generateEnglishDetails = async () => {
    if (!process.env.API_KEY) {
      alert("API Key is missing in environment variables.");
      return;
    }
    
    if (!newLyricTitleTe && !newLyricContent) {
      alert("Please enter Telugu Title or Content to generate English details.");
      return;
    }

    setIsAiGenerating(true);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `
        You are a helper for a Telugu Lyric App.
        I will provide a Telugu Title and/or Lyrics.
        Please generate:
        1. An English transliteration for the Title.
        2. If lyrics are provided, generate a version where each Telugu line is followed by its English transliteration in parentheses on the next line.
        
        Input Telugu Title: ${newLyricTitleTe}
        Input Lyrics: ${newLyricContent}
        
        Return ONLY a JSON object with keys: "titleEn" (string) and "content" (string).
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      const jsonStr = response.text;
      if (jsonStr) {
        const result = JSON.parse(jsonStr);
        if (result.titleEn) setNewLyricTitleEn(result.titleEn);
        if (result.content) setNewLyricContent(result.content);
        showToast("Auto-generated English details!");
      }
    } catch (error) {
      console.error("AI Error:", error);
      alert("Failed to generate English details. Please try again.");
    } finally {
      setIsAiGenerating(false);
    }
  };

  // --- Lyrics Management Functions ---

  const handleSaveLyric = () => {
    if (!newLyricTitleEn || !newLyricTitleTe || !newLyricContent) {
      alert("Please fill all lyric fields");
      return;
    }

    let updatedLyrics = [...lyrics];

    if (editingLyricId) {
      // Edit existing
      updatedLyrics = updatedLyrics.map(l => 
        l.id === editingLyricId 
          ? { ...l, titleEn: newLyricTitleEn, titleTe: newLyricTitleTe, content: newLyricContent, startingLetter: newLyricLetter }
          : l
      );
      showToast("Lyric Updated Successfully");
    } else {
      // Add new
      const newLyric: Lyric = {
        id: `custom_${Date.now()}`,
        titleEn: newLyricTitleEn,
        titleTe: newLyricTitleTe,
        content: newLyricContent,
        startingLetter: newLyricLetter
      };
      updatedLyrics.push(newLyric);
      showToast("Lyric Added Successfully");
    }

    setLyrics(updatedLyrics);
    localStorage.setItem('hermon_all_lyrics_db', JSON.stringify(updatedLyrics));

    // Reset Form
    setEditingLyricId(null);
    setNewLyricTitleEn('');
    setNewLyricTitleTe('');
    setNewLyricContent('');
  };

  const handleEditLyric = (lyric: Lyric) => {
    setEditingLyricId(lyric.id);
    setNewLyricTitleEn(lyric.titleEn);
    setNewLyricTitleTe(lyric.titleTe);
    setNewLyricContent(lyric.content);
    setNewLyricLetter(lyric.startingLetter);
    // Scroll to top of dashboard to see form
    const dash = document.querySelector('.ios-scroll');
    if (dash) dash.scrollTop = 0;
  };

  const handleDeleteLyric = (id: string) => {
    if (window.confirm("Are you sure you want to delete this lyric?")) {
      const updatedLyrics = lyrics.filter(l => l.id !== id);
      setLyrics(updatedLyrics);
      localStorage.setItem('hermon_all_lyrics_db', JSON.stringify(updatedLyrics));
      showToast("Lyric Deleted");
    }
  };

  // --- Video Management Functions ---

  const handleSaveVideo = () => {
    if (!newVideoTitle || !newVideoArtist || !newVideoUrl) {
      alert("Please fill all video fields");
      return;
    }

    const ytId = getYouTubeId(newVideoUrl);
    if (!ytId) {
      alert("Invalid YouTube URL");
      return;
    }

    const thumbnail = `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg`;
    let updatedSongs = [...songs];

    if (editingSongId) {
      // Edit existing
      updatedSongs = updatedSongs.map(s => 
        s.id === editingSongId 
          ? { ...s, title: newVideoTitle, artist: newVideoArtist, videoUrl: newVideoUrl, thumbnail }
          : s
      );
      showToast("Video Updated Successfully");
    } else {
      // Add new
      const newSong: Song = {
        id: `vid_${Date.now()}`,
        title: newVideoTitle,
        artist: newVideoArtist,
        videoUrl: newVideoUrl,
        thumbnail,
        duration: "0:00", // Placeholder
        views: "0"
      };
      updatedSongs.push(newSong);
      showToast("Video Added Successfully");
    }

    setSongs(updatedSongs);
    localStorage.setItem('hermon_all_songs_db', JSON.stringify(updatedSongs));

    // Reset Form
    setEditingSongId(null);
    setNewVideoTitle('');
    setNewVideoArtist('');
    setNewVideoUrl('');
  };

  const handleEditVideo = (song: Song) => {
    setEditingSongId(song.id);
    setNewVideoTitle(song.title);
    setNewVideoArtist(song.artist);
    setNewVideoUrl(song.videoUrl);
    const dash = document.querySelector('.ios-scroll');
    if (dash) dash.scrollTop = 0;
  };

  const handleDeleteVideo = (id: string) => {
    if (window.confirm("Are you sure you want to delete this video?")) {
      const updatedSongs = songs.filter(s => s.id !== id);
      setSongs(updatedSongs);
      localStorage.setItem('hermon_all_songs_db', JSON.stringify(updatedSongs));
      showToast("Video Deleted");
    }
  };

  // Enhanced Canvas Generation Function
  const generateLyricImage = async () => {
    if (!selectedLyric) return;
    setIsDownloading(true);

    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Set High Resolution (Portrait for Stories/Mobile)
      const width = 1080;
      const height = 1920;
      canvas.width = width;
      canvas.height = height;

      // --- 1. Background (Rich Deep Gradient) ---
      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, '#000000');
      gradient.addColorStop(0.3, '#101018'); 
      gradient.addColorStop(1, '#1e1e2f');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // --- 2. Header (App Name) ---
      ctx.fillStyle = '#0A84FF';
      ctx.font = 'bold 36px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.textAlign = 'center';
      const appName = "H E R M O N   M E L O D I E S";
      ctx.fillText(appName, width / 2, 100);

      // --- 3. Song Title ---
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 70px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.shadowColor = "rgba(10, 132, 255, 0.5)";
      ctx.shadowBlur = 25;
      
      const title = lyricViewLang === 'TELUGU' ? selectedLyric.titleTe : selectedLyric.titleEn;
      
      // Basic text wrapping for Title
      const wrapText = (text: string, x: number, y: number, maxWidth: number, lineHeight: number, isTitle = false) => {
        const words = text.split(' ');
        let line = '';
        let currentY = y;
        
        for (let n = 0; n < words.length; n++) {
          const testLine = line + words[n] + ' ';
          const metrics = ctx.measureText(testLine);
          if (metrics.width > maxWidth && n > 0) {
            ctx.fillText(line, x, currentY);
            line = words[n] + ' ';
            currentY += lineHeight;
          } else {
            line = testLine;
          }
        }
        ctx.fillText(line, x, currentY);
        return currentY + lineHeight;
      }
      
      let contentStartY = 300;
      contentStartY = wrapText(title, width / 2, 300, 950, 90, true);
      
      ctx.shadowBlur = 0; // Reset shadow

      // --- Divider ---
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(width / 2 - 150, contentStartY);
      ctx.lineTo(width / 2 + 150, contentStartY);
      ctx.stroke();

      // --- 4. Lyrics Body ---
      ctx.fillStyle = '#f0f0f0';
      ctx.font = '500 40px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      
      const lines = selectedLyric.content.split('\n');
      let y = contentStartY + 120;
      const lineHeight = 65;
      const maxWidth = 940;

      // Filter lines logic for the image
      const filteredLines = lines.filter(line => {
         if (!line.trim()) return true;
         const isEnglishLine = line.trim().startsWith('(') || /^[A-Za-z0-9\s.,!?-]+$/.test(line.trim());
         if (lyricViewLang === 'TELUGU' && isEnglishLine) return false;
         if (lyricViewLang === 'ENGLISH' && !isEnglishLine) return false;
         return true;
      });

      filteredLines.forEach(line => {
        // Prevent writing over footer
        if (y > height - 450) return;

        if (!line.trim()) {
           y += 30; 
           return;
        }
        // Strip Parens for English
        const cleanLine = line.replace(/[()]/g, '');
        y = wrapText(cleanLine, width / 2, y, maxWidth, lineHeight);
      });

      // --- 5. Footer ---
      const footerY = height - 120;
      
      // Footer bg gradient
      const footerGrad = ctx.createLinearGradient(0, height - 450, 0, height);
      footerGrad.addColorStop(0, 'rgba(0,0,0,0)');
      footerGrad.addColorStop(0.4, 'rgba(0,0,0,0.8)');
      footerGrad.addColorStop(1, '#000000');
      ctx.fillStyle = footerGrad;
      ctx.fillRect(0, height - 450, width, 450);

      // --- Draw User Logo in Footer ---
      try {
        const logoImg = new Image();
        logoImg.crossOrigin = "Anonymous";
        logoImg.src = LOGO_URL;
        
        await new Promise((resolve, reject) => {
          logoImg.onload = resolve;
          logoImg.onerror = resolve; // Continue even if logo fails
        });

        // Circular clipping for logo
        const logoSize = 140;
        const logoX = width / 2 - logoSize / 2;
        const logoY = footerY - 260;

        ctx.save();
        ctx.beginPath();
        ctx.arc(width / 2, logoY + logoSize / 2, logoSize / 2, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(logoImg, logoX, logoY, logoSize, logoSize);
        ctx.restore();
        
        // Border for logo
        ctx.beginPath();
        ctx.arc(width / 2, logoY + logoSize / 2, logoSize / 2, 0, Math.PI * 2);
        ctx.lineWidth = 6;
        ctx.strokeStyle = 'rgba(255,255,255,0.2)';
        ctx.stroke();

      } catch (e) {
        console.log("Logo load failed for canvas", e);
      }

      // Designed By Text
      ctx.fillStyle = '#0A84FF';
      ctx.font = '600 28px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.fillText('DESIGNED BY', width / 2, footerY - 60);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 42px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.fillText('HERMON PRAYER HALL', width / 2, footerY);

      // Save
      const dataUrl = canvas.toDataURL('image/jpeg', 0.95);
      const link = document.createElement('a');
      link.download = `${selectedLyric.titleEn.replace(/\s+/g, '_')}_HermonMelodies.jpg`;
      link.href = dataUrl;
      link.click();
      
      setTimeout(() => setIsDownloading(false), 1000);

    } catch (err) {
      console.error("Canvas Error:", err);
      setIsDownloading(false);
    }
  };

  // Media Session API for Background Playback
  useEffect(() => {
    if (currentSong && 'mediaSession' in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: currentSong.title,
        artist: currentSong.artist,
        artwork: [
          { src: currentSong.thumbnail, sizes: '96x96', type: 'image/jpeg' },
          { src: currentSong.thumbnail, sizes: '512x512', type: 'image/jpeg' },
        ]
      });

      navigator.mediaSession.setActionHandler('play', () => setIsPlaying(true));
      navigator.mediaSession.setActionHandler('pause', () => setIsPlaying(false));
      navigator.mediaSession.setActionHandler('previoustrack', playPrevious);
      navigator.mediaSession.setActionHandler('nexttrack', playNext);
    }
  }, [currentSong]); 

  // Sync Video/YouTube Element with State
  useEffect(() => {
    // Handle standard video element
    const video = videoRef.current;
    
    // YouTube Iframe logic via postMessage
    const ytId = currentSong ? getYouTubeId(currentSong.videoUrl) : null;
    if (ytId && youtubePlayerRef.current && youtubePlayerRef.current.contentWindow) {
        // YouTube API requires sending messages to contentWindow
        const command = isPlaying ? 'playVideo' : 'pauseVideo';
        try {
          youtubePlayerRef.current.contentWindow.postMessage(JSON.stringify({
              event: 'command',
              func: command,
              args: []
          }), '*');
        } catch (e) {
          console.warn("YouTube control error:", e);
        }
    } else if (video) {
        // Standard Video Logic with Promise safety
        video.playbackRate = playbackRate;
        
        const handleVideoPlay = async () => {
           try {
             if (isPlaying && video.paused) {
                await video.play();
             } else if (!isPlaying && !video.paused) {
                video.pause();
             }
           } catch (error) {
             console.error("Playback error:", error);
             // If play fails (e.g. autoplay policy), revert state
             if (isPlaying) setIsPlaying(false);
           }
        };
        
        handleVideoPlay();
    }
  }, [isPlaying, currentSong, playbackRate]);

  const toggleFavorite = (id: string) => {
    const newFavs = favorites.includes(id) 
      ? favorites.filter(f => f !== id) 
      : [...favorites, id];
    setFavorites(newFavs);
    localStorage.setItem('hermon_favorites', JSON.stringify(newFavs));
  };

  const handleShare = async (title: string, text: string, url: string = '') => {
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url: url || window.location.href });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      handleCopyLink(url || text);
    }
  };

  const handleCopyLink = (text: string) => {
    navigator.clipboard.writeText(text);
    showToast("Link Copied");
  };

  const playNext = () => {
    if (!currentSong) return;
    const currentIndex = songs.findIndex(s => s.id === currentSong.id);
    const nextIndex = (currentIndex + 1) % songs.length;
    handleSongSelect(songs[nextIndex]);
  };

  const playPrevious = () => {
    if (!currentSong) return;
    const currentIndex = songs.findIndex(s => s.id === currentSong.id);
    const prevIndex = (currentIndex - 1 + songs.length) % songs.length;
    handleSongSelect(songs[prevIndex]);
  };

  const handleTabChange = (tab: Tab) => {
    if (tab === activeTab && !showAdminDashboard) return;
    setIsLoading(true);
    setShowAdminDashboard(false); // Reset admin dashboard view on tab change
    setTimeout(() => {
      setActiveTab(tab);
      if (tab === Tab.LYRICS) {
        setSelectedChar(null);
        setSelectedLyric(null);
        setSearchQuery('');
      }
      setIsLoading(false);
    }, 300);
  };

  const handleCharSelect = (char: string) => {
    setIsLoading(true);
    setTimeout(() => {
      setSelectedChar(char === '#' ? 'ALL' : char);
      setSelectedLyric(null);
      setIsLoading(false);
    }, 300);
  };

  const handleLyricSelect = (lyric: Lyric) => {
     setIsLoading(true);
     setTimeout(() => {
        setSelectedLyric(lyric);
        setIsLoading(false);
        setLyricViewLang('TELUGU'); // Reset to Telugu by default
        if (contentRef.current) contentRef.current.scrollTop = 0;
     }, 300);
  };

  const handleSongSelect = (song: Song) => {
    if (currentSong?.id === song.id) {
       setIsPlayerOpen(true);
       return;
    }
    
    setIsBuffering(true);
    setProgress(0);
    setDuration(0);
    setPlaybackRate(1); 
    setCurrentSong(song);
    setIsPlaying(true);
    setIsPlayerOpen(true);
  };

  const closePlayer = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (videoRef.current) videoRef.current.pause();
    
    // Stop YouTube video
    if (youtubePlayerRef.current && youtubePlayerRef.current.contentWindow) {
        youtubePlayerRef.current.contentWindow.postMessage(JSON.stringify({
            event: 'command',
            func: 'pauseVideo',
            args: []
        }), '*');
    }

    setIsPlaying(false);
    setIsPlayerOpen(false);
    setProgress(0);
    setDuration(0);
    setCurrentSong(null); 
  };

  const minimizePlayer = () => setIsPlayerOpen(false);

  const toggleFullscreen = () => {
    // Request fullscreen on the wrapper div (playerWrapperRef)
    // This ensures custom controls remain visible
    const element = playerWrapperRef.current;
    if (!element) return;
    
    if (!document.fullscreenElement) {
      if (element.requestFullscreen) {
        element.requestFullscreen();
      } else if ((element as any).webkitRequestFullscreen) {
        (element as any).webkitRequestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if ((document as any).webkitExitFullscreen) {
        (document as any).webkitExitFullscreen();
      }
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current && !isScrubbing) {
      setProgress(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) setDuration(videoRef.current.duration);
  };

  const handleBufferStart = () => setIsBuffering(true);
  const handleBufferEnd = () => setIsBuffering(false);
  const handlePlaying = () => {
    setIsBuffering(false);
    if (!isPlaying) setIsPlaying(true);
  };
  
  const handleVideoEnded = () => {
    playNext();
  };

  const handleError = (e: any) => {
    const videoError = videoRef.current?.error;
    console.error("Video Error:", videoError, e);
    setIsBuffering(false);
    setIsPlaying(false);
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  // Improved Scrubbing Handlers
  const handleScrubChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = Number(e.target.value);
    setProgress(time);
  };

  const handleScrubStart = () => {
    setIsScrubbing(true);
  };

  const handleScrubEnd = () => {
    setIsScrubbing(false);
    if (videoRef.current) {
        videoRef.current.currentTime = progress;
    }
  };

  const handleBibleDoubleTap = () => {
    const now = Date.now();
    if (now - lastTapRef.current < 300) {
      setIsBibleFullscreen(!isBibleFullscreen);
    }
    lastTapRef.current = now;
  };

  // --- Render Functions ---

  const renderDesignedByFooter = () => (
    <div className="mt-8 mb-6 animate-slide-up-stagger w-full px-2" style={{ animationDelay: '0.1s' }}>
       <button 
         onClick={() => setShowSocials(!showSocials)}
         className="glass-panel px-5 py-3 rounded-full flex items-center justify-between gap-4 border border-white/10 relative overflow-hidden group hover:border-ios-accent/30 transition-all w-full max-w-xs mx-auto active:scale-95 shadow-lg"
       >
          {/* Ambient Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-20 bg-ios-accent/20 blur-xl rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <div className="flex items-center gap-3 z-10 min-w-0">
             <div className="w-10 h-10 rounded-full border-2 border-white/20 overflow-hidden shadow-lg shrink-0">
                <img src={FOOTER_LOGO_URL} alt="Hermon Prayer Hall" className="w-full h-full object-cover" />
             </div>
             <div className="flex flex-col items-start min-w-0">
                <span className="text-[10px] text-ios-accent font-bold uppercase tracking-[1px] truncate w-full text-left">{t('designedBy')}</span>
                <span className="text-sm font-bold text-white truncate w-full text-left">Hermon Prayer Hall</span>
             </div>
          </div>
          
          <ChevronDown size={18} className={`text-white/50 transition-transform duration-300 shrink-0 ${showSocials ? 'rotate-180 text-white' : ''}`} />
       </button>
       
       {/* Expandable Social Links */}
       <div className={`grid grid-cols-4 gap-3 mt-4 px-4 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] overflow-hidden ${showSocials ? 'max-h-24 opacity-100 translate-y-0' : 'max-h-0 opacity-0 -translate-y-4 pointer-events-none'}`}>
          <a href="https://www.instagram.com/hermonuprayerhall?igsh=ejdkZHA0MGQwazJh" target="_blank" rel="noopener noreferrer" className="aspect-square rounded-2xl bg-white/5 hover:bg-white/10 flex items-center justify-center border border-white/5 transition-all hover:scale-110 active:scale-95 group/icon shadow-lg">
            <Instagram size={22} className="text-white/60 group-hover/icon:text-[#E1306C] transition-colors" />
          </a>
          <a href="https://www.facebook.com/thehermonchurch/" target="_blank" rel="noopener noreferrer" className="aspect-square rounded-2xl bg-white/5 hover:bg-white/10 flex items-center justify-center border border-white/5 transition-all hover:scale-110 active:scale-95 group/icon shadow-lg">
            <Facebook size={22} className="text-white/60 group-hover/icon:text-[#1877F2] transition-colors" />
          </a>
          <a href="https://youtube.com/@hermonprayerhall?si=4-Eos7wYn_pEpRsO" target="_blank" rel="noopener noreferrer" className="aspect-square rounded-2xl bg-white/5 hover:bg-white/10 flex items-center justify-center border border-white/5 transition-all hover:scale-110 active:scale-95 group/icon shadow-lg">
            <Youtube size={22} className="text-white/60 group-hover/icon:text-[#FF0000] transition-colors" />
          </a>
          <a href="https://maps.app.goo.gl/Am5LYGUZQfEaU6D9A" target="_blank" rel="noopener noreferrer" className="aspect-square rounded-2xl bg-white/5 hover:bg-white/10 flex items-center justify-center border border-white/5 transition-all hover:scale-110 active:scale-95 group/icon shadow-lg">
            <MapPin size={22} className="text-white/60 group-hover/icon:text-[#34A853] transition-colors" />
          </a>
       </div>
    </div>
  );

  const renderDailyPromiseModal = () => {
    if (!showDailyPromise || !dailyPromiseImage) return null;
    return (
       <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-md animate-scale-in">
          <div className="w-full max-w-sm flex flex-col items-center">
             <div className="text-center mb-6">
                <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-ios-accent to-ios-purple mb-2">{t('dailyPromise')}</h2>
                <p className="text-white/60 text-sm">{t('todaysWord')}</p>
             </div>
             
             <div className="w-full aspect-[4/5] rounded-[32px] overflow-hidden shadow-glow-blue border border-white/10 mb-8 relative group bg-black/50">
                <img src={dailyPromiseImage} alt="Daily Promise" className="w-full h-full object-contain" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
             </div>
             
             <button 
                onClick={closeDailyPromise}
                className="w-full bg-white text-black font-bold py-4 rounded-2xl active:scale-95 transition-transform flex items-center justify-center gap-2"
             >
                {t('amen')} <CheckCircle size={20} />
             </button>
          </div>
       </div>
    );
  };

  const renderLanguageModal = () => {
     if (!showLanguageModal) return null;
     const languages = ['English', 'Telugu', 'Hindi'];
     
     return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md animate-scale-in" onClick={() => setShowLanguageModal(false)}>
           <div className="w-full max-w-xs glass-panel rounded-[32px] p-6" onClick={(e) => e.stopPropagation()}>
              <h2 className="text-xl font-bold text-white mb-6 text-center">Select Language</h2>
              <div className="space-y-3">
                 {languages.map(lang => (
                    <button 
                       key={lang}
                       onClick={() => handleLanguageChange(lang)}
                       className={`w-full p-4 rounded-2xl flex items-center justify-between transition-all ${currentLanguage === lang ? 'bg-ios-accent text-white shadow-glow-blue' : 'bg-white/5 text-white/70 hover:bg-white/10'}`}
                    >
                       <span className="font-medium text-lg">{lang}</span>
                       {currentLanguage === lang && <Check size={20} />}
                    </button>
                 ))}
              </div>
           </div>
        </div>
     );
  };

  const renderExitScreen = () => {
     return (
        <div className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center animate-fade-in">
           <div className="mesh-bg opacity-50">
             <div className="mesh-orb-1" />
             <div className="mesh-orb-2" />
           </div>
           
           <div className="relative flex flex-col items-center animate-scale-in">
              <div className="w-32 h-32 rounded-full border-2 border-white/10 flex items-center justify-center mb-8 shadow-glow-blue bg-black/50 backdrop-blur-md relative overflow-hidden">
                 <img src={LOGO_URL} alt="Logo" className="w-full h-full object-contain p-2" />
              </div>
              
              <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-ios-accent to-white mb-3">
                 Good Bye
              </h2>
              <p className="text-white/50">
                 May the grace of our Lord Jesus Christ be with you.
              </p>
           </div>
        </div>
     );
  };

  const renderLogin = () => {
    return (
      <div className="absolute inset-0 z-50 flex items-center justify-center p-6 bg-black">
        <div className="mesh-bg">
          <div className="mesh-orb-1" />
          <div className="mesh-orb-2" />
          <div className="mesh-orb-3" />
        </div>
        
        <div className="w-full max-w-sm glass-morphism rounded-[32px] p-8 animate-pop-in relative overflow-hidden shadow-2xl">
          {/* Decorative Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-ios-accent/20 blur-3xl rounded-full" />
          
          <div className="relative z-10 flex flex-col items-center">
            {/* Logo in Login - Increased size and object-contain as requested */}
            <div className="w-32 h-32 rounded-full bg-black border-2 border-white/20 shadow-glow-blue flex items-center justify-center mb-6 overflow-hidden relative">
               <img src={LOGO_URL} alt="Logo" className="w-full h-full object-contain p-1" />
            </div>
            
            <h1 className="text-3xl font-bold text-white text-center mb-2">{t('hermonMelodies')}</h1>
            <p className="text-white/60 text-center mb-8 text-sm">
              {isRegistering ? t('joinFamily') : t('signIn')}
            </p>
            
            <form onSubmit={handleAuth} className="w-full space-y-4">
              {/* Name Field - Only for Registration */}
              {isRegistering && (
                <div className="space-y-1 animate-slide-up-stagger">
                  <label className="text-xs font-bold text-ios-accent ml-4 uppercase tracking-wider">Full Name</label>
                  <div className="relative group">
                    <div className="absolute inset-0 bg-white/5 rounded-2xl blur-md group-hover:bg-ios-accent/10 transition-colors" />
                    <div className="relative bg-white/5 border border-white/10 rounded-2xl flex items-center px-4 py-3.5 backdrop-blur-md focus-within:border-ios-accent/50 transition-colors">
                      <User size={20} className="text-white/50 mr-3" />
                      <input 
                        type="text" 
                        value={nameInput}
                        onChange={(e) => setNameInput(e.target.value)}
                        placeholder="Enter your name" 
                        className="bg-transparent text-white placeholder-white/30 w-full focus:outline-none"
                        required={isRegistering}
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-bold text-ios-accent ml-4 uppercase tracking-wider">Email</label>
                <div className="relative group">
                  <div className="absolute inset-0 bg-white/5 rounded-2xl blur-md group-hover:bg-ios-accent/10 transition-colors" />
                  <div className="relative bg-white/5 border border-white/10 rounded-2xl flex items-center px-4 py-3.5 backdrop-blur-md focus-within:border-ios-accent/50 transition-colors">
                    <Mail size={20} className="text-white/50 mr-3" />
                    <input 
                      type="email" 
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="Enter your email" 
                      className="bg-transparent text-white placeholder-white/30 w-full focus:outline-none"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-ios-accent ml-4 uppercase tracking-wider">Password</label>
                <div className="relative group">
                  <div className="absolute inset-0 bg-white/5 rounded-2xl blur-md group-hover:bg-ios-accent/10 transition-colors" />
                  <div className="relative bg-white/5 border border-white/10 rounded-2xl flex items-center px-4 py-3.5 backdrop-blur-md focus-within:border-ios-accent/50 transition-colors">
                    <Lock size={20} className="text-white/50 mr-3" />
                    <input 
                      type="password" 
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder="Enter your password" 
                      className="bg-transparent text-white placeholder-white/30 w-full focus:outline-none"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Error Message */}
              {authError && (
                 <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 flex items-center gap-2 animate-scale-in">
                    <AlertCircle size={16} className="text-red-500 shrink-0" />
                    <p className="text-red-400 text-xs font-medium">{authError}</p>
                 </div>
              )}

              <button 
                type="submit" 
                disabled={isLoginLoading}
                className="w-full mt-6 bg-gradient-to-r from-ios-accent to-ios-accentGlow text-white font-bold py-4 rounded-2xl shadow-glow-blue hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                {isLoginLoading ? (
                  <Loader2 size={24} className="animate-spin" />
                ) : (
                  <>
                    Join to family <ArrowRight size={20} />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 flex flex-col items-center gap-2">
               <div className="flex items-center gap-2">
                 <div className="h-[1px] w-12 bg-white/10"></div>
                 <span className="text-white/30 text-xs">OR</span>
                 <div className="h-[1px] w-12 bg-white/10"></div>
               </div>
               
               <button 
                 onClick={() => { setIsRegistering(!isRegistering); setAuthError(''); }}
                 className="text-ios-accent text-sm font-semibold hover:text-white transition-colors py-2"
               >
                 {isRegistering ? 'Already have an account? Sign In' : 'New here? Create Account'}
               </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderAdminDashboard = () => {
     return (
        <div className="ios-scroll pt-24 px-6 pb-40 animate-slide-up-stagger">
           <div className="flex items-center gap-3 mb-8">
              <button 
                 onClick={() => setShowAdminDashboard(false)} 
                 className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20"
              >
                 <ChevronLeft size={24} />
              </button>
              <h1 className="text-3xl font-bold text-white">{t('adminDashboard')}</h1>
           </div>

           {/* Admin Tab Switcher */}
           <div className="flex p-1 bg-white/10 rounded-xl mb-8">
              <button 
                onClick={() => setAdminTab('LYRICS')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${adminTab === 'LYRICS' ? 'bg-ios-accent text-white shadow-glow-blue' : 'text-white/50 hover:text-white'}`}
              >
                Lyrics
              </button>
              <button 
                onClick={() => setAdminTab('VIDEOS')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${adminTab === 'VIDEOS' ? 'bg-ios-accent text-white shadow-glow-blue' : 'text-white/50 hover:text-white'}`}
              >
                Videos
              </button>
              <button 
                onClick={() => setAdminTab('SETTINGS')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${adminTab === 'SETTINGS' ? 'bg-ios-accent text-white shadow-glow-blue' : 'text-white/50 hover:text-white'}`}
              >
                Settings
              </button>
           </div>

           {/* --- LYRICS TAB --- */}
           {adminTab === 'LYRICS' && (
             <div className="space-y-8 animate-scale-in">
                {/* Add/Edit Lyric Form */}
                <div className="glass-panel p-6 rounded-[32px] relative overflow-hidden group">
                   <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-ios-accent to-ios-purple" />
                   
                   <div className="flex items-center justify-between mb-6 relative z-10">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-ios-accent/20 flex items-center justify-center text-ios-accent">
                           {editingLyricId ? <Edit2 size={20} /> : <PenTool size={20} />}
                        </div>
                        <h2 className="text-xl font-bold text-white">{editingLyricId ? 'Edit Lyric' : 'Add New Lyric'}</h2>
                      </div>
                      {editingLyricId && (
                        <button onClick={() => {
                          setEditingLyricId(null);
                          setNewLyricTitleEn(''); setNewLyricTitleTe(''); setNewLyricContent('');
                        }} className="text-xs text-red-400 hover:text-red-300 font-bold uppercase">Cancel Edit</button>
                      )}
                   </div>

                   <div className="space-y-4">
                      <div>
                        <label className="text-xs font-bold text-white/50 uppercase tracking-wider mb-2 block">English Title</label>
                        <input 
                          type="text"
                          value={newLyricTitleEn}
                          onChange={(e) => setNewLyricTitleEn(e.target.value)}
                          placeholder="e.g., Agni Mandinchu"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-ios-accent/50 transition-colors"
                        />
                      </div>
                      
                      <div>
                        <label className="text-xs font-bold text-white/50 uppercase tracking-wider mb-2 block">Telugu Title</label>
                        <input 
                          type="text"
                          value={newLyricTitleTe}
                          onChange={(e) => setNewLyricTitleTe(e.target.value)}
                          placeholder="e.g., అగ్ని మండించు"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-ios-accent/50 transition-colors"
                        />
                      </div>

                      <div>
                         <label className="text-xs font-bold text-white/50 uppercase tracking-wider mb-2 block">Start Letter</label>
                         <select 
                           value={newLyricLetter}
                           onChange={(e) => setNewLyricLetter(e.target.value)}
                           className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-ios-accent/50 transition-colors appearance-none"
                         >
                           {TELUGU_GRID.filter(c => c.type !== 'special').map(c => (
                             <option key={c.char} value={c.char} className="bg-gray-900">{c.char}</option>
                           ))}
                         </select>
                      </div>

                      <div>
                        <label className="text-xs font-bold text-white/50 uppercase tracking-wider mb-2 block">Content (Lyrics)</label>
                        <textarea 
                          value={newLyricContent}
                          onChange={(e) => setNewLyricContent(e.target.value)}
                          placeholder="Enter lyrics here... (Use English transliteration in parenthesis)"
                          className="w-full h-32 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-ios-accent/50 transition-colors resize-none"
                        />
                      </div>

                      <div className="flex gap-2">
                        <button 
                           onClick={generateEnglishDetails}
                           disabled={isAiGenerating}
                           className="flex-1 bg-gradient-to-r from-ios-purple to-pink-500 text-white font-bold py-3.5 rounded-xl shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
                        >
                           {isAiGenerating ? <Loader2 size={20} className="animate-spin" /> : <Sparkles size={20} />}
                           {isAiGenerating ? "Generating..." : "Auto-Fill"}
                        </button>

                        <button 
                           onClick={handleSaveLyric}
                           className="flex-1 bg-gradient-to-r from-ios-accent to-ios-accentGlow text-white font-bold py-3.5 rounded-xl shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2 mt-2"
                        >
                           {editingLyricId ? <Save size={20} /> : <Plus size={20} />}
                           {editingLyricId ? 'Update Lyric' : 'Add to Library'}
                        </button>
                      </div>
                   </div>
                </div>

                {/* List of Lyrics */}
                <div className="glass-panel p-6 rounded-[32px]">
                   <h2 className="text-xl font-bold text-white mb-4">Manage Lyrics ({lyrics.length})</h2>
                   <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
                      {lyrics.slice().reverse().map(lyric => (
                         <div key={lyric.id} className="bg-white/5 p-3 rounded-xl flex items-center justify-between group hover:bg-white/10 transition-colors">
                            <div className="flex items-center gap-3 overflow-hidden">
                               <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-xs font-bold text-white/70">
                                  {lyric.startingLetter}
                               </div>
                               <div className="min-w-0">
                                  <p className="font-bold text-white text-sm truncate">{lyric.titleTe}</p>
                                  <p className="text-xs text-white/40 truncate">{lyric.titleEn}</p>
                               </div>
                            </div>
                            <div className="flex gap-2">
                               <button 
                                 onClick={() => handleEditLyric(lyric)}
                                 className="p-2 rounded-lg bg-ios-accent/20 text-ios-accent hover:bg-ios-accent hover:text-white transition-colors"
                               >
                                  <Edit2 size={16} />
                               </button>
                               <button 
                                 onClick={() => handleDeleteLyric(lyric.id)}
                                 className="p-2 rounded-lg bg-red-500/20 text-red-500 hover:bg-red-500 hover:text-white transition-colors"
                               >
                                  <Trash2 size={16} />
                               </button>
                            </div>
                         </div>
                      ))}
                   </div>
                </div>
             </div>
           )}

           {/* --- VIDEOS TAB --- */}
           {adminTab === 'VIDEOS' && (
             <div className="space-y-8 animate-scale-in">
                {/* Add/Edit Video Form */}
                <div className="glass-panel p-6 rounded-[32px] relative overflow-hidden">
                   <div className="flex items-center justify-between mb-6 relative z-10">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-ios-accent/20 flex items-center justify-center text-ios-accent">
                           <Video size={20} />
                        </div>
                        <h2 className="text-xl font-bold text-white">{editingSongId ? 'Edit Video' : 'Add New Video'}</h2>
                      </div>
                      {editingSongId && (
                        <button onClick={() => {
                          setEditingSongId(null);
                          setNewVideoTitle(''); setNewVideoArtist(''); setNewVideoUrl('');
                        }} className="text-xs text-red-400 hover:text-red-300 font-bold uppercase">Cancel Edit</button>
                      )}
                   </div>

                   <div className="space-y-4">
                      <div>
                        <label className="text-xs font-bold text-white/50 uppercase tracking-wider mb-2 block">Video Title</label>
                        <input 
                          type="text"
                          value={newVideoTitle}
                          onChange={(e) => setNewVideoTitle(e.target.value)}
                          placeholder="e.g., Hosanna"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-ios-accent/50 transition-colors"
                        />
                      </div>
                      
                      <div>
                        <label className="text-xs font-bold text-white/50 uppercase tracking-wider mb-2 block">Artist / Channel</label>
                        <input 
                          type="text"
                          value={newVideoArtist}
                          onChange={(e) => setNewVideoArtist(e.target.value)}
                          placeholder="e.g., Bro. Anil Kumar"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-ios-accent/50 transition-colors"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-bold text-white/50 uppercase tracking-wider mb-2 block">YouTube URL</label>
                        <input 
                          type="text"
                          value={newVideoUrl}
                          onChange={(e) => setNewVideoUrl(e.target.value)}
                          placeholder="https://www.youtube.com/watch?v=..."
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-ios-accent/50 transition-colors"
                        />
                      </div>

                      <button 
                         onClick={handleSaveVideo}
                         className="w-full bg-gradient-to-r from-ios-accent to-ios-accentGlow text-white font-bold py-3.5 rounded-xl shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2 mt-2"
                      >
                         {editingSongId ? <Save size={20} /> : <Plus size={20} />}
                         {editingSongId ? 'Update Video' : 'Add Video'}
                      </button>
                   </div>
                </div>

                {/* List of Videos */}
                <div className="glass-panel p-6 rounded-[32px]">
                   <h2 className="text-xl font-bold text-white mb-4">Manage Videos ({songs.length})</h2>
                   <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
                      {songs.slice().reverse().map(song => (
                         <div key={song.id} className="bg-white/5 p-3 rounded-xl flex items-center justify-between group hover:bg-white/10 transition-colors">
                            <div className="flex items-center gap-3 overflow-hidden">
                               <div className="w-12 h-8 rounded-lg overflow-hidden relative shrink-0">
                                  <img src={song.thumbnail} className="w-full h-full object-cover" />
                               </div>
                               <div className="min-w-0">
                                  <p className="font-bold text-white text-sm truncate">{song.title}</p>
                                  <p className="text-xs text-white/40 truncate">{song.artist}</p>
                               </div>
                            </div>
                            <div className="flex gap-2">
                               <button 
                                 onClick={() => handleEditVideo(song)}
                                 className="p-2 rounded-lg bg-ios-accent/20 text-ios-accent hover:bg-ios-accent hover:text-white transition-colors"
                               >
                                  <Edit2 size={16} />
                               </button>
                               <button 
                                 onClick={() => handleDeleteVideo(song.id)}
                                 className="p-2 rounded-lg bg-red-500/20 text-red-500 hover:bg-red-500 hover:text-white transition-colors"
                               >
                                  <Trash2 size={16} />
                               </button>
                            </div>
                         </div>
                      ))}
                   </div>
                </div>
             </div>
           )}

           {/* --- SETTINGS TAB --- */}
           {adminTab === 'SETTINGS' && (
             <div className="space-y-8 animate-scale-in">
                {/* Daily Promise Section */}
                <div className="glass-panel p-6 rounded-[32px] relative overflow-hidden group">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-ios-purple/20 blur-[60px] rounded-full" />
                   
                   <div className="flex items-center gap-3 mb-4 relative z-10">
                      <div className="w-10 h-10 rounded-xl bg-ios-purple/20 flex items-center justify-center text-ios-purple">
                         <ImageIcon size={20} />
                      </div>
                      <h2 className="text-xl font-bold text-white">Daily Promise Image</h2>
                   </div>
                   
                   <p className="text-white/50 text-sm mb-4">
                      Upload an image that users will see upon login.
                   </p>
                   
                   <div className="space-y-4">
                      {/* File Upload Button */}
                      <div 
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full bg-white/5 border border-dashed border-white/20 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-white/10 transition-colors group/upload"
                      >
                         <input 
                           type="file" 
                           ref={fileInputRef} 
                           onChange={handleFileUpload} 
                           accept="image/*" 
                           className="hidden" 
                         />
                         <div className="w-16 h-16 rounded-full bg-ios-purple/20 flex items-center justify-center mb-4 group-hover/upload:scale-110 transition-transform">
                            <Upload size={28} className="text-ios-purple" />
                         </div>
                         <p className="text-white font-medium mb-1">Click to Upload Image</p>
                         <p className="text-white/40 text-xs">Supports JPG, PNG (Max 2MB)</p>
                      </div>
                      
                      {adminDailyImageInput && (
                         <div className="w-full rounded-2xl overflow-hidden border border-white/10 bg-black/40">
                            <div className="p-3 border-b border-white/5 bg-white/5 flex justify-between items-center">
                               <span className="text-xs font-bold text-white/50 uppercase tracking-wider">Preview</span>
                               <button onClick={() => setAdminDailyImageInput('')} className="text-red-400 text-xs hover:text-red-300">Remove</button>
                            </div>
                            <div className="aspect-video relative">
                              <img 
                                src={adminDailyImageInput} 
                                className="w-full h-full object-contain" 
                                alt="Preview"
                              />
                            </div>
                         </div>
                      )}

                      <button 
                         onClick={saveDailyPromise}
                         disabled={!adminDailyImageInput}
                         className={`w-full font-bold py-3 rounded-xl transition-all ${!adminDailyImageInput ? 'bg-white/10 text-white/30 cursor-not-allowed' : 'bg-ios-purple text-white hover:bg-ios-purple/90 active:scale-95'}`}
                      >
                         Save Today's Verse
                      </button>
                   </div>
                </div>

                {/* User Database Section */}
                <div className="glass-panel p-6 rounded-[32px]">
                   <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                         <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center text-green-500">
                            <Users size={20} />
                         </div>
                         <div>
                            <h2 className="text-xl font-bold text-white">User Database</h2>
                            <p className="text-white/40 text-xs">{registeredUsers.length} registered members</p>
                         </div>
                      </div>
                   </div>

                   <div className="space-y-3">
                      {registeredUsers.length === 0 ? (
                         <p className="text-white/30 text-center py-4">No registered users yet</p>
                      ) : (
                         registeredUsers.map((u, idx) => (
                            <div key={idx} className="bg-white/5 p-4 rounded-2xl flex items-center justify-between">
                               <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-black flex items-center justify-center border border-white/10 font-bold">
                                     {u.name.charAt(0).toUpperCase()}
                                  </div>
                                  <div>
                                     <p className="font-bold text-white text-sm">{u.name}</p>
                                     <p className="text-white/40 text-xs">{u.email}</p>
                                  </div>
                               </div>
                               <span className="text-[10px] text-white/30 bg-white/5 px-2 py-1 rounded-md">
                                  {u.joined || 'Member'}
                               </span>
                            </div>
                         ))
                      )}
                   </div>
                </div>
             </div>
           )}
        </div>
     );
  };

  const renderProfile = () => {
    return (
      <div className="ios-scroll pt-24 px-6 pb-40">
        <h1 className="text-4xl font-bold text-white mb-8">{t('myProfile')}</h1>
        
        <div className="glass-panel p-6 rounded-[32px] relative overflow-hidden mb-6 animate-scale-in">
           {/* Background Art */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-ios-accent/10 blur-[80px] rounded-full" />
           
           <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gray-700 to-black border-2 border-white/20 flex items-center justify-center mb-4 shadow-lg relative">
                 <span className="text-3xl font-bold text-white">
                   {user ? user.charAt(0).toUpperCase() : 'U'}
                 </span>
                 {isAdmin && (
                    <div className="absolute -bottom-2 -right-2 bg-ios-accent text-white p-1.5 rounded-full border-2 border-black shadow-lg">
                       <Shield size={16} fill="currentColor" />
                    </div>
                 )}
              </div>
              
              <h2 className="text-xl font-bold text-white mb-1">{user}</h2>
              <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-500/20 border border-green-500/30">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                <span className="text-green-500 text-xs font-bold uppercase tracking-wider">
                   {isAdmin ? 'Administrator' : 'Family Member'}
                </span>
              </div>
           </div>
           
           <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-white/5 rounded-2xl p-4 flex flex-col items-center">
                 <span className="text-3xl font-bold text-white mb-1">{favorites.length}</span>
                 <span className="text-xs text-white/50 uppercase tracking-wider">{t('favorites')}</span>
              </div>
              <div className="bg-white/5 rounded-2xl p-4 flex flex-col items-center">
                 <span className="text-3xl font-bold text-white mb-1">
                    {isAdmin ? registeredUsers.length : '0'}
                 </span>
                 <span className="text-xs text-white/50 uppercase tracking-wider">
                    {isAdmin ? 'Users' : 'Playlists'}
                 </span>
              </div>
           </div>
        </div>

        <div className="space-y-4 animate-slide-up-stagger" style={{ animationDelay: '0.1s' }}>
           <h3 className="text-ios-accent font-bold uppercase tracking-wider text-sm ml-4 mb-2">{t('account')}</h3>
           
           {/* Admin Button */}
           {isAdmin && (
              <button 
                 onClick={() => { loadAdminData(); setShowAdminDashboard(true); }}
                 className="w-full bg-gradient-to-r from-ios-purple/20 to-ios-purple/10 border border-ios-purple/30 p-4 rounded-2xl flex items-center justify-between group active:scale-[0.98] transition-all mb-4"
              >
                 <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-ios-purple text-white flex items-center justify-center shadow-glow-purple">
                       <Shield size={20} />
                    </div>
                    <div className="text-left">
                       <span className="font-bold text-white block">{t('adminDashboard')}</span>
                       <span className="text-xs text-ios-purple font-medium">Manage Users & Content</span>
                    </div>
                 </div>
                 <ChevronLeft size={20} className="rotate-180 text-ios-purple" />
              </button>
           )}
           
           {renderDesignedByFooter()}

           <button onClick={handleLogout} className="w-full glass-panel p-4 rounded-2xl flex items-center justify-between group active:scale-[0.98] transition-all border-red-500/30 hover:bg-red-500/10">
              <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center text-red-500">
                    <LogOut size={20} />
                 </div>
                 <span className="font-medium text-red-500">{t('logOut')}</span>
              </div>
              <ChevronLeft size={20} className="rotate-180 text-red-500/50" />
           </button>
           
           <div className="pt-8 text-center">
              <p className="text-white/30 text-xs">Hermon Melodies v1.0.5</p>
              <p className="text-white/20 text-[10px] mt-1">Designed by Hermon Prayer Hall</p>
           </div>
        </div>
      </div>
    );
  };

  const renderBible = () => {
    return (
       <div className={`ios-scroll pt-24 pb-40 px-4 h-full flex flex-col gap-4 transition-all duration-300 ${isBibleFullscreen ? 'fixed inset-0 z-[200] bg-black pt-12 pb-12' : ''}`}>
           {/* Close Button for Fullscreen */}
           {isBibleFullscreen && (
             <button 
               onClick={() => setIsBibleFullscreen(false)}
               className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 z-[210] active:scale-95 transition-transform"
             >
               <Minimize size={20} />
             </button>
           )}

           {/* Top Content (Hidden in Fullscreen if desired, but user asked for footer at top) */}
           <div className={isBibleFullscreen ? 'hidden' : 'block'}>
              {/* Header with Maximize Button */}
              <div className="relative mb-2 animate-scale-in flex items-center justify-center">
                  <div className="text-center">
                      <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-ios-accent to-white">{t('hermonVerse')}</h2>
                      <p className="text-white/50 text-sm">{t('readWord')}</p>
                  </div>
                  
                  {/* New Maximize Button */}
                  <button 
                    onClick={() => setIsBibleFullscreen(true)}
                    className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all active:scale-95"
                    title="Fullscreen Mode"
                  >
                     <Maximize size={20} />
                  </button>
              </div>

              {/* Designed By Footer (Moved to Top) */}
              {renderDesignedByFooter()}

              {/* Today's Promise Manual View Button */}
              {dailyPromiseImage && (
                <button
                  onClick={() => setShowDailyPromise(true)}
                  className="w-full glass-panel p-4 rounded-[24px] flex items-center gap-4 group active:scale-[0.98] transition-all relative overflow-hidden animate-slide-up-stagger mb-4"
                >
                    {/* Shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-ios-accent/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                    
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-yellow-400 to-orange-500 flex items-center justify-center text-white shadow-glow-blue shrink-0">
                      <Sun size={28} className="animate-pulse-slow" /> 
                    </div>
                    <div className="text-left flex-1">
                      <h3 className="text-white font-bold text-lg">{t('dailyPromise')}</h3>
                      <p className="text-white/50 text-xs font-medium">{t('todaysWord')}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                      <ArrowRight size={20} className="text-white/70 group-hover:text-white" />
                    </div>
                </button>
              )}
           </div>

           <div className={`flex-1 w-full glass-panel rounded-[32px] overflow-hidden shadow-glass relative bg-white animate-slide-up-stagger ${isBibleFullscreen ? 'fixed inset-0 z-[200] rounded-none h-full' : 'min-h-[60vh]'}`} style={{ animationDelay: '0.1s' }}>
               {/* Double Tap Area Overlay / Hint */}
               <div 
                 className={`absolute top-0 left-0 right-0 h-12 bg-black/5 z-10 flex items-center justify-center cursor-pointer ${isBibleFullscreen ? 'hidden' : ''}`}
                 onTouchEnd={handleBibleDoubleTap}
                 onDoubleClick={() => setIsBibleFullscreen(!isBibleFullscreen)}
               >
                 <div className="flex items-center gap-2 opacity-50">
                    <Maximize size={12} className="text-black" />
                    <span className="text-[10px] text-black font-bold uppercase tracking-wider">Double Tap Header to Expand</span>
                 </div>
               </div>

               <iframe 
                 src="https://www.bible.com/bible/96/JHN.1.TEV"
                 className="w-full h-full border-none pt-12" // Add padding top for the touch area
                 title="Hermon Verse Bible"
               />
           </div>
       </div>
    );
  };

  const renderHome = () => {
    // Filter logic using unified state
    const filteredLyrics = lyrics.filter(l => 
      l.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) || 
      l.titleTe.includes(searchQuery) ||
      l.content.includes(searchQuery)
    );

    const filteredSongs = songs.filter(s => 
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      s.artist.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <div className="ios-scroll pb-40">
         {/* Fixed Header with Search */}
         <div className="pt-16 px-6 pb-6 relative">
            {!searchQuery && (
              <div className="flex justify-between items-center mb-6 animate-scale-in">
                 {/* Hermon Verse / Melodies Toggle */}
                 <button 
                   onClick={handleViewSwitch} 
                   className="relative overflow-hidden text-xs font-bold text-ios-accent uppercase tracking-[2px] bg-ios-accent/10 px-4 py-2 rounded-full border border-ios-accent/20 transition-all hover:bg-ios-accent/20 active:scale-95 group"
                 >
                   <span className="relative z-10 flex items-center gap-2">
                     {viewMode === 'MELODIES' ? t('hermonVerse') : t('hermonMelodies')}
                     <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                   </span>
                   {rippleActive && <span className="absolute inset-0 bg-ios-accent/30 rounded-full animate-ripple origin-center" />}
                 </button>

                 {/* Translate Button Trigger */}
                 <button 
                    onClick={() => setShowLanguageModal(true)}
                    className="w-10 h-10 rounded-full bg-gradient-to-tr from-ios-accent/20 to-ios-purple/20 border border-white/20 flex items-center justify-center text-white font-bold text-sm hover:scale-110 transition-transform active:scale-95 group/lang"
                 >
                    <Languages size={20} className="text-white group-hover/lang:text-ios-accent transition-colors" />
                 </button>
              </div>
            )}
            
            {viewMode === 'MELODIES' && !searchQuery && (
              <div className="flex flex-col items-center">
                <button 
                  onClick={() => handleCharSelect('#')}
                  className="animate-scale-in flex flex-col items-center justify-center pt-4 pb-2 group cursor-pointer transition-transform active:scale-95"
                >
                  <h1 className="text-5xl font-bold text-white mb-2 tracking-tight text-center">Hermon</h1>
                  <div className="relative px-2">
                    <h1 className="text-5xl font-bold text-gradient-blue tracking-tight text-center relative z-10">Melodies</h1>
                  </div>
                </button>
                
                {/* Designed By Section */}
                {renderDesignedByFooter()}
              </div>
            )}
            
            {/* Search Bar (Only in Melodies Mode) */}
            {viewMode === 'MELODIES' && (
              <div className={`mt-8 relative group transition-all duration-300 ${searchQuery ? '-mt-6' : ''}`}>
                 <div className="absolute inset-0 bg-white/5 rounded-2xl blur-xl group-hover:bg-ios-accent/20 transition-colors duration-500" />
                 <div className="relative bg-white/10 border border-white/10 rounded-2xl flex items-center px-4 py-4 backdrop-blur-md">
                    <Search size={22} className="text-white/50 mr-3" />
                    <input 
                      type="text" 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t('searchPlaceholder')} 
                      className="bg-transparent text-white placeholder-white/30 w-full focus:outline-none text-lg"
                    />
                    {searchQuery && (
                      <button onClick={() => setSearchQuery('')} className="text-white/50 hover:text-white">
                        <X size={20} />
                      </button>
                    )}
                 </div>
              </div>
            )}
         </div>

         {/* View Content Logic */}
         {viewMode === 'BIBLE' ? (
            renderBible()
         ) : (
            /* Melodies Content */
            <>
               {!searchQuery && (
                 <div className="px-4 mt-6 animate-scale-in">
                    <div className="glass-panel rounded-[32px] p-6 relative overflow-hidden shadow-glass">
                       <div className="flex justify-between items-center mb-6 px-2">
                          <h3 className="text-white font-bold text-xl">{t('teluguIndex')}</h3>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_10px_#4ade80]" />
                            <span className="text-xs text-white/50 font-medium">{t('liveLibrary')}</span>
                          </div>
                       </div>
                       <TeluguGrid onSelect={handleCharSelect} activeChar={selectedChar} />
                    </div>
                 </div>
               )}

               {/* Search Results View */}
               {searchQuery && (
                 <div className="px-6 pb-20 animate-slide-up-stagger">
                    {filteredLyrics.length === 0 && filteredSongs.length === 0 ? (
                      <div className="text-center text-white/40 mt-10">
                         <p>{t('noResults')} "{searchQuery}"</p>
                      </div>
                    ) : (
                      <div className="space-y-8">
                         {/* Matching Lyrics */}
                         {filteredLyrics.length > 0 && (
                           <div>
                              <h3 className="text-ios-accent font-bold uppercase tracking-wider text-sm mb-4">Lyrics</h3>
                              <div className="grid gap-3">
                                {filteredLyrics.map((lyric) => (
                                   <div 
                                     key={lyric.id}
                                     onClick={() => handleLyricSelect(lyric)}
                                     className="glass-panel p-4 rounded-2xl flex items-center gap-4 cursor-pointer hover:bg-white/10 transition-colors"
                                   >
                                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center font-bold border border-white/10">
                                         {lyric.titleTe.charAt(0)}
                                      </div>
                                      <div>
                                         <p className="font-bold text-white">{lyric.titleTe}</p>
                                         <p className="text-xs text-white/50">{lyric.titleEn}</p>
                                      </div>
                                   </div>
                                ))}
                              </div>
                           </div>
                         )}

                         {/* Matching Videos */}
                         {filteredSongs.length > 0 && (
                           <div>
                              <h3 className="text-ios-accent font-bold uppercase tracking-wider text-sm mb-4">Videos</h3>
                              <div className="grid gap-3">
                                {filteredSongs.map((song) => (
                                   <div 
                                     key={song.id}
                                     onClick={() => handleSongSelect(song)}
                                     className="glass-panel p-3 rounded-2xl flex items-center gap-4 cursor-pointer hover:bg-white/10 transition-colors"
                                   >
                                      <div className="w-16 h-10 rounded-lg overflow-hidden relative">
                                        <img src={song.thumbnail} className="w-full h-full object-cover" />
                                        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                                          <Play size={16} className="fill-white text-white" />
                                        </div>
                                      </div>
                                      <div>
                                         <p className="font-bold text-white text-sm">{song.title}</p>
                                         <p className="text-xs text-white/50">{song.artist}</p>
                                      </div>
                                   </div>
                                ))}
                              </div>
                           </div>
                         )}
                      </div>
                    )}
                 </div>
               )}
            </>
         )}
      </div>
    );
  };

  const renderLyricsList = () => {
    // 1. Filter by Char
    const byChar = selectedChar === 'ALL' 
      ? lyrics 
      : lyrics.filter(l => l.startingLetter === selectedChar);

    // 2. Filter by Search Query
    const filtered = byChar.filter(l => 
      !searchQuery || 
      l.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) || 
      l.titleTe.includes(searchQuery)
    );

    return (
      <div ref={contentRef} className="ios-scroll pb-40">
        <div className="pt-16 px-6 pb-6 sticky top-0 z-20 bg-black/80 backdrop-blur-xl border-b border-white/5">
           <button 
             onClick={() => { setSelectedChar(null); setSearchQuery(''); }} 
             className="flex items-center text-ios-accent mb-4 hover:brightness-125 transition-all"
           >
              <ChevronLeft size={22} /> 
              <span className="text-lg font-medium">{t('library')}</span>
           </button>
           
           <h1 className="text-4xl font-bold text-white tracking-tight mb-6">
             {selectedChar === 'ALL' ? 'All Songs' : <span className="flex items-center gap-3">Letter <span className="text-transparent bg-clip-text bg-gradient-to-r from-ios-accent to-ios-purple text-5xl">{selectedChar}</span></span>}
           </h1>

           {/* Filter Search Input */}
           <div className="relative group">
               <div className="absolute inset-0 bg-white/5 rounded-xl blur-md group-hover:bg-ios-accent/10 transition-colors" />
               <div className="relative bg-white/10 border border-white/10 rounded-xl flex items-center px-3 py-3">
                  <Search size={18} className="text-white/50 mr-3" />
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Filter ${selectedChar === 'ALL' ? 'all' : selectedChar} songs...`} 
                    className="bg-transparent text-white placeholder-white/30 w-full focus:outline-none text-base font-medium"
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')} className="text-white/50 hover:text-white">
                      <X size={18} />
                    </button>
                  )}
               </div>
           </div>
        </div>

        <div className="px-4 mt-4 flex flex-col gap-3">
          {filtered.length === 0 ? (
             <div className="flex flex-col items-center justify-center h-64 text-white/30">
                <Search size={48} className="mb-4 opacity-50" />
                <p className="text-lg">No songs found</p>
             </div>
          ) : (
            filtered.map((lyric, idx) => (
              <div 
                key={lyric.id}
                onClick={() => handleLyricSelect(lyric)}
                className="glass-panel p-5 rounded-[24px] flex justify-between items-center group cursor-pointer active:scale-98 transition-all hover:bg-white/10 hover:border-ios-accent/30 animate-scale-in"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div className="flex items-center gap-5">
                   <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gray-800 to-black flex items-center justify-center text-white/80 font-bold border border-white/10 shadow-lg">
                      {lyric.titleTe.charAt(0)}
                   </div>
                   <div>
                      <h3 className="text-lg font-bold text-white mb-0.5 group-hover:text-ios-accent transition-colors">{lyric.titleTe}</h3>
                      <p className="text-white/40 text-sm font-medium tracking-wide">{lyric.titleEn}</p>
                   </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-ios-accent group-hover:text-white transition-all">
                   <ChevronLeft size={16} className="rotate-180 text-white/30 group-hover:text-white" />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

  const renderLyricDetail = () => {
    if (!selectedLyric) return null;
    const isFav = favorites.includes(selectedLyric.id);
    const lines = selectedLyric.content.split('\n');

    return (
      <div ref={contentRef} className="ios-scroll h-screen bg-black">
        {/* Transparent Floating Header */}
        <div className="fixed top-0 left-0 right-0 z-30 px-6 h-24 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent backdrop-blur-[2px]">
          <button onClick={() => setSelectedLyric(null)} className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-colors">
            <ChevronLeft size={24} className="text-white" />
          </button>
          
          <div className="flex gap-3">
             <button 
               onClick={generateLyricImage}
               disabled={isDownloading}
               className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-colors disabled:opacity-50"
             >
                {isDownloading ? <Loader2 size={20} className="animate-spin text-white" /> : <Download size={20} className="text-white" />}
             </button>
             <button 
               onClick={() => toggleFavorite(selectedLyric.id)} 
               className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-colors"
             >
                <Heart size={20} className={isFav ? "fill-ios-pink text-ios-pink shadow-glow-purple" : "text-white"} />
             </button>
             <button 
                onClick={() => handleShare(selectedLyric.titleTe, selectedLyric.content)}
                className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-colors"
             >
                <Share2 size={20} className="text-white" />
             </button>
          </div>
        </div>

        <div className="px-6 pt-32 pb-48 text-center max-w-lg mx-auto">
           {/* Title Section */}
           <div className="mb-12 animate-scale-in">
             <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-ios-accent/10 border border-ios-accent/20 mb-6">
               <span className="w-1.5 h-1.5 rounded-full bg-ios-accent animate-pulse" />
               <span className="text-ios-accent text-xs font-bold uppercase tracking-widest">{t('worshipMode')}</span>
             </div>
             
             <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 leading-tight drop-shadow-2xl">
               {selectedLyric.titleTe}
             </h1>
             <h2 className="text-lg text-white/50 font-medium tracking-wide mb-6">
               {selectedLyric.titleEn}
             </h2>

             {/* Language Switcher */}
             <div className="flex justify-center">
                <div className="bg-white/10 p-1 rounded-full flex relative">
                   {/* Sliding Background */}
                   <div 
                      className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-ios-accent rounded-full shadow-lg transition-transform duration-300 ease-out`}
                      style={{ 
                         transform: lyricViewLang === 'TELUGU' ? 'translateX(0)' : 'translateX(100%)',
                         left: lyricViewLang === 'TELUGU' ? '4px' : '0' 
                      }}
                   />
                   
                   <button 
                      onClick={() => setLyricViewLang('TELUGU')}
                      className={`relative z-10 px-6 py-2 rounded-full text-sm font-bold transition-colors duration-300 ${lyricViewLang === 'TELUGU' ? 'text-white' : 'text-white/50 hover:text-white/80'}`}
                   >
                      Telugu
                   </button>
                   <button 
                      onClick={() => setLyricViewLang('ENGLISH')}
                      className={`relative z-10 px-6 py-2 rounded-full text-sm font-bold transition-colors duration-300 ${lyricViewLang === 'ENGLISH' ? 'text-white' : 'text-white/50 hover:text-white/80'}`}
                   >
                      English
                   </button>
                </div>
             </div>
           </div>
           
           {/* Staggered Animated Lyrics with Intelligent Filtering */}
           <div className="space-y-6 relative">
             {lines.map((line, index) => {
               // Handle empty lines as stanza breaks
               if (!line.trim()) return <div key={index} className="h-8" />;
               
               // Detect if line is English transliteration (starts with ( or contains mostly English)
               const isEnglishLine = line.trim().startsWith('(') || /^[A-Za-z0-9\s.,!?-]+$/.test(line.trim());
               
               // Logic to hide line based on selected language
               if (lyricViewLang === 'TELUGU' && isEnglishLine) return null;
               if (lyricViewLang === 'ENGLISH' && !isEnglishLine) return null;

               return (
                 <div 
                   key={index} 
                   className="opacity-0 animate-lyric-reveal"
                   style={{ animationDelay: `${index * 120}ms`, animationFillMode: 'forwards' }}
                 >
                   <p className={`
                     ${isEnglishLine 
                        // Updated: English lyrics now look Bold and Beautiful like Telugu
                        ? 'text-2xl md:text-3xl text-white font-bold leading-relaxed tracking-wide hover:text-ios-accent transition-colors duration-300 drop-shadow-lg' 
                        : 'text-2xl md:text-3xl text-white font-bold leading-relaxed tracking-wide hover:text-ios-accent transition-colors duration-300 drop-shadow-lg'}
                   `}>
                     {line.replace(/[()]/g, '') /* Clean parens for English view */}
                   </p>
                 </div>
               );
             })}
             
             {/* Decorative End Element */}
             <div className="pt-16 opacity-0 animate-slide-up-stagger" style={{ animationDelay: `${lines.length * 80 + 400}ms` }}>
                <div className="w-16 h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent mx-auto rounded-full" />
             </div>
           </div>
        </div>
      </div>
    );
  };

  const renderFavorites = () => {
    const favLyrics = lyrics.filter(l => favorites.includes(l.id));
    const favSongs = songs.filter(s => favorites.includes(s.id));
    const isEmpty = favLyrics.length === 0 && favSongs.length === 0;

    return (
      <div className="ios-scroll pt-24 px-6 pb-40">
        <h1 className="text-4xl font-bold text-white mb-8">{t('favorites')}</h1>
        
        {isEmpty ? (
          <div className="text-center text-white/30 mt-20">
             <Heart size={48} className="mx-auto mb-4 opacity-50" />
             <p className="text-lg">{t('noFavs')}</p>
             <p className="text-sm mt-2 opacity-60">{t('tapHeart')}</p>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Favorite Lyrics Section */}
            {favLyrics.length > 0 && (
              <div className="grid gap-3 animate-slide-up-stagger">
                 <h2 className="text-ios-accent font-bold uppercase tracking-wider text-sm mb-2">{t('savedLyrics')}</h2>
                 {favLyrics.map(lyric => (
                   <div key={lyric.id} onClick={() => handleLyricSelect(lyric)} className="glass-panel p-4 rounded-[24px] flex items-center justify-between cursor-pointer active:scale-98 transition-all">
                      <div className="flex items-center gap-4">
                         <div className="w-12 h-12 rounded-full bg-ios-pink/20 flex items-center justify-center text-ios-pink font-bold border border-ios-pink/20">
                           {lyric.titleTe.charAt(0)}
                         </div>
                         <div className="flex-1">
                            <h3 className="font-bold text-lg text-white">{lyric.titleTe}</h3>
                            <p className="text-xs text-white/50">{lyric.titleEn}</p>
                         </div>
                      </div>
                      <button 
                        onClick={(e) => { e.stopPropagation(); toggleFavorite(lyric.id); }}
                        className="p-2 -mr-2 text-ios-pink hover:bg-white/10 rounded-full"
                      >
                        <Heart size={20} className="fill-ios-pink" />
                      </button>
                   </div>
                 ))}
              </div>
            )}

            {/* Favorite Songs Section */}
            {favSongs.length > 0 && (
              <div className="grid gap-3 animate-slide-up-stagger" style={{ animationDelay: '0.1s' }}>
                 <h2 className="text-ios-accent font-bold uppercase tracking-wider text-sm mb-2">{t('savedVideos')}</h2>
                 {favSongs.map(song => (
                   <div key={song.id} onClick={() => handleSongSelect(song)} className="glass-panel p-3 rounded-[24px] flex gap-4 items-center cursor-pointer active:scale-[0.98] transition-all">
                      <div className="w-20 h-14 rounded-xl overflow-hidden shadow-lg relative shrink-0">
                         <img src={song.thumbnail} className="w-full h-full object-cover" />
                         <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                            <Play size={10} fill="white" className="text-white ml-0.5" />
                         </div>
                      </div>
                      <div className="flex-1 min-w-0">
                         <h3 className="font-bold text-white text-lg truncate">{song.title}</h3>
                         <p className="text-sm text-ios-accent truncate">{song.artist}</p>
                      </div>
                      <button 
                        onClick={(e) => { e.stopPropagation(); toggleFavorite(song.id); }}
                        className="p-2 text-ios-pink hover:bg-white/10 rounded-full"
                      >
                        <Heart size={20} className="fill-ios-pink" />
                      </button>
                   </div>
                 ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  // If not logged in, show login screen
  if (!user && !isExiting) {
    return renderLogin();
  }

  const ytId = currentSong ? getYouTubeId(currentSong.videoUrl) : null;

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden text-white font-sans bg-black">
      <div className="mesh-bg">
        <div className="mesh-orb-1" />
        <div className="mesh-orb-2" />
        <div className="mesh-orb-3" />
      </div>
      
      {isLoading && <Loading />}
      {isExiting && renderExitScreen()}
      
      {/* Modals */}
      {renderDailyPromiseModal()}
      {renderLanguageModal()}

      {/* Toast Notification */}
      <div className={`fixed top-10 left-1/2 -translate-x-1/2 z-[100] bg-white/20 backdrop-blur-md px-6 py-3 rounded-full border border-white/10 transition-all duration-300 ${showCopyToast ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}>
        <span className="text-white font-semibold flex items-center gap-2">
           {showAdminDashboard ? <CheckCircle size={16} /> : (toastMessage.includes("Praise") ? <Heart size={16} fill="white" /> : <LinkIcon size={16} />)} 
           {toastMessage || 'Link Copied'}
        </span>
      </div>

      <main className="h-full w-full max-w-lg mx-auto relative shadow-2xl overflow-hidden bg-black/20 backdrop-blur-sm border-x border-white/5">
         {/* Main Content Router */}
         {activeTab === Tab.LYRICS && !showAdminDashboard && (selectedLyric ? renderLyricDetail() : selectedChar ? renderLyricsList() : renderHome())}
         
         {activeTab === Tab.SONGS && !showAdminDashboard && (
            <div className="ios-scroll pt-24 px-6 pb-40">
                <h1 className="text-4xl font-bold text-white mb-8">{t('videoLibrary')}</h1>
                <div className="grid gap-4">
                  {songs.map((song) => (
                    <div key={song.id} onClick={() => handleSongSelect(song)} className="glass-panel p-3 rounded-[24px] flex gap-4 items-center cursor-pointer active:scale-[0.98] transition-all">
                        <div className="w-20 h-14 rounded-xl overflow-hidden shadow-lg relative shrink-0">
                           <img src={song.thumbnail} className="w-full h-full object-cover" />
                           <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                              <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                                 <Play size={10} fill="white" className="text-white ml-0.5" />
                              </div>
                           </div>
                        </div>
                        <div className="flex-1 min-w-0">
                           <h3 className="font-bold text-white text-lg truncate">{song.title}</h3>
                           <p className="text-sm text-ios-accent truncate">{song.artist}</p>
                        </div>
                    </div>
                  ))}
                </div>
            </div>
         )}
         
         {activeTab === Tab.FAVORITES && !showAdminDashboard && !selectedLyric && renderFavorites()}
         {activeTab === Tab.FAVORITES && !showAdminDashboard && selectedLyric && renderLyricDetail()}

         {activeTab === Tab.PROFILE && !showAdminDashboard && renderProfile()}

         {/* Admin View */}
         {showAdminDashboard && renderAdminDashboard()}

         {/* Mini Player - Dynamic Island Style */}
         {currentSong && !isPlayerOpen && !selectedLyric && (
           <div 
             className="absolute bottom-28 left-6 right-6 h-[72px] glass-morphism rounded-[36px] flex items-center px-2 z-40 cursor-pointer shadow-neumorphic active:scale-[0.98] transition-transform" 
             onClick={() => setIsPlayerOpen(true)}
           >
              <div className="w-[60px] h-[60px] rounded-full overflow-hidden relative ml-1 border-2 border-black/50">
                 <img src={currentSong.thumbnail} className="w-full h-full object-cover" />
                 {/* Video Indicator */}
                 <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                    <Video size={20} className="text-white drop-shadow-lg" />
                 </div>
              </div>
              <div className="flex-1 min-w-0 px-4">
                 <p className="font-bold text-base truncate text-white">{currentSong.title}</p>
                 <p className="text-xs text-ios-accent truncate font-medium uppercase tracking-wide">{t('playingVideo')}</p>
              </div>
              
              <div className="flex items-center gap-2">
                <button 
                  onClick={(e) => { e.stopPropagation(); setIsPlaying(!isPlaying); }}
                  className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 shadow-lg"
                >
                   {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" className="ml-0.5" />}
                </button>
                <button 
                  onClick={closePlayer}
                  className="w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                   <X size={18} />
                </button>
              </div>
           </div>
         )}
         
         {/* Full Screen Player */}
         {currentSong && (
           <div 
             ref={playerWrapperRef}
             className={`fixed inset-0 z-[60] flex flex-col bg-black transition-all duration-500 cubic-bezier(0.32, 0.72, 0, 1) ${isPlayerOpen ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'}`}
           >
             {/* Dynamic Ambient Background using Song Thumbnail */}
             <div className="absolute inset-0 overflow-hidden">
                <div 
                   className="absolute inset-0 bg-cover bg-center transition-all duration-1000 transform scale-110 blur-[80px] opacity-60"
                   style={{ backgroundImage: `url(${currentSong.thumbnail})` }}
                />
                <div className="absolute inset-0 bg-black/40" /> {/* Overlay for readability */}
             </div>
             
             {/* Header */}
             <div className="relative z-10 pt-14 px-6 flex items-center justify-between">
                <button onClick={minimizePlayer} className="w-10 h-1 rounded-full bg-white/20 mx-auto absolute left-0 right-0 top-6 cursor-pointer hover:bg-white/40 transition-colors" />
                
                <button onClick={minimizePlayer} className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
                  <ChevronDown size={28} className="text-white" />
                </button>
                
                <span className="text-xs font-bold tracking-[2px] uppercase text-white/50">{t('playingVideo')}</span>
                
                <div className="flex gap-3">
                  <button 
                     onClick={toggleFullscreen} 
                     className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white"
                     title="Fullscreen"
                  >
                    {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
                  </button>
                  <button 
                     onClick={() => handleCopyLink(currentSong.videoUrl)} 
                     className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white"
                  >
                    <LinkIcon size={20} />
                  </button>
                  <button 
                     onClick={closePlayer} 
                     className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white"
                  >
                    <X size={20} />
                  </button>
                </div>
             </div>

             {/* Video Container */}
             <div className="flex-1 flex flex-col items-center justify-center p-4 relative z-10 w-full max-w-4xl mx-auto">
                <div 
                 ref={playerContainerRef}
                 className={`relative w-full ${isFullscreen ? 'h-full flex items-center justify-center bg-black' : 'aspect-video rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.5)]'} overflow-hidden transition-all duration-700 bg-black ${!isFullscreen && isPlaying ? 'scale-100' : (!isFullscreen ? 'scale-95 opacity-90' : '')}`}
                >
                   {ytId ? (
                      // YouTube Player Integration - Improved Reliability with native controls
                      <iframe 
                        ref={youtubePlayerRef}
                        className={`object-cover ${isFullscreen ? 'w-full h-full' : 'w-full h-full rounded-[32px]'}`}
                        src={`https://www.youtube.com/embed/${ytId}?autoplay=1&playsinline=1&controls=1&rel=0&modestbranding=1&origin=${window.location.origin}`}
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                   ) : (
                      // Standard HTML5 Video
                      <video 
                        key={currentSong.id} 
                        ref={videoRef}
                        src={currentSong.videoUrl}
                        controls={false} // Disable native controls for custom scrubber
                        className={`object-cover ${isFullscreen ? 'w-auto h-full max-w-full' : 'w-full h-full'}`}
                        onTimeUpdate={handleTimeUpdate}
                        onLoadedMetadata={handleLoadedMetadata}
                        onWaiting={handleBufferStart}
                        onCanPlay={handleBufferEnd}
                        onPlaying={handlePlaying}
                        onEnded={handleVideoEnded}
                        onError={handleError}
                        playsInline={true}
                        autoPlay
                        crossOrigin="anonymous"
                        preload="auto"
                        onClick={() => setIsPlaying(!isPlaying)}
                      />
                   )}
                   
                   {/* Buffering Indicator */}
                   {isBuffering && (
                     <div className="absolute inset-0 flex items-center justify-center bg-black/40 z-20 backdrop-blur-[2px] pointer-events-none">
                       <div className="relative">
                         <Loader2 size={56} className="text-white animate-spin drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
                       </div>
                     </div>
                   )}

                   {/* Play Overlay (Only for non-YT to avoid click blocking, handled via API for YT) */}
                   {!isPlaying && !isBuffering && !ytId && (
                     <div 
                       className="absolute inset-0 bg-black/20 flex items-center justify-center cursor-pointer hover:bg-black/30 transition-colors z-10"
                       onClick={() => setIsPlaying(true)}
                     >
                       <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:scale-110 transition-transform">
                         <Play size={32} className="text-white fill-white ml-1" />
                       </div>
                     </div>
                   )}
                </div>
                
                {/* Controls Section */}
                <div className={`mt-8 w-full px-4 ${isFullscreen ? 'hidden' : 'block'}`}>
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex-1 min-w-0 mr-4">
                      <h2 className="text-2xl font-bold text-white mb-1 truncate">{currentSong.title}</h2>
                      <p className="text-lg text-white/60 truncate font-medium">{currentSong.artist}</p>
                    </div>
                    <button 
                       onClick={() => toggleFavorite(currentSong.id)}
                       className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all active:scale-90"
                    >
                       <Heart size={28} className={favorites.includes(currentSong.id) ? "fill-ios-pink text-ios-pink shadow-glow-purple" : "text-white"} />
                    </button>
                  </div>

                  {/* Progress Bar (Visible only for MP4/Standard Video) */}
                  {!ytId && (
                    <div className="w-full mb-2">
                      <input
                        type="range"
                        min="0"
                        max={duration || 100}
                        value={progress}
                        onChange={handleScrubChange}
                        onMouseDown={handleScrubStart}
                        onMouseUp={handleScrubEnd}
                        onTouchStart={handleScrubStart}
                        onTouchEnd={handleScrubEnd}
                        className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer"
                        style={{
                          background: `linear-gradient(to right, #0A84FF ${(progress / (duration || 1)) * 100}%, rgba(255,255,255,0.2) ${(progress / (duration || 1)) * 100}%)`
                        }}
                      />
                      <div className="flex justify-between mt-2 text-xs font-medium text-white/50">
                        <span>{formatTime(progress)}</span>
                        <span>{formatTime(duration)}</span>
                      </div>
                    </div>
                  )}

                  {/* Main Controls */}
                  <div className="flex items-center justify-center gap-8 mt-4 relative">
                    <button onClick={playPrevious} className="text-white/70 hover:text-white transition-colors">
                      <SkipBack size={32} />
                    </button>
                    <button 
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="w-20 h-20 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform shadow-glow-blue"
                    >
                      {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
                    </button>
                    <button onClick={playNext} className="text-white/70 hover:text-white transition-colors">
                      <SkipForward size={32} />
                    </button>
                    
                    {/* Bottom Fullscreen Toggle for Accessibility */}
                    <button 
                      onClick={toggleFullscreen}
                      className="absolute right-0 top-1/2 -translate-y-1/2 p-2 rounded-full text-white/70 hover:text-white transition-colors"
                    >
                       {isFullscreen ? <Minimize size={24} /> : <Maximize size={24} />}
                    </button>
                  </div>
                </div>
             </div>
           </div>
         )}

         {/* iOS 26 Floating Tab Bar */}
         {!selectedLyric && !isPlayerOpen && (
           <div className="absolute bottom-8 left-8 right-8 h-20 glass-morphism rounded-[32px] flex justify-around items-center z-50 shadow-glass-sm transition-all duration-500">
             {viewMode === 'BIBLE' ? (
                /* Bible Mode Navigation - Only Bible and Account */
                <>
                    <button 
                        onClick={() => handleTabChange(Tab.LYRICS)} 
                        className={`relative flex flex-col items-center justify-center w-12 h-full transition-all duration-300 ${activeTab === Tab.LYRICS ? 'text-ios-accent -translate-y-2' : 'text-white/40'}`}
                    >
                        {activeTab === Tab.LYRICS && <div className="absolute -top-3 w-1.5 h-1.5 bg-ios-accent rounded-full shadow-glow-blue" />}
                        <BookOpen size={24} className={activeTab === Tab.LYRICS ? "drop-shadow-[0_0_10px_rgba(10,132,255,0.8)]" : ""} />
                    </button>
                    <button 
                        onClick={() => handleTabChange(Tab.PROFILE)} 
                        className={`relative flex flex-col items-center justify-center w-12 h-full transition-all duration-300 ${activeTab === Tab.PROFILE ? 'text-ios-accent -translate-y-2' : 'text-white/40'}`}
                    >
                        {activeTab === Tab.PROFILE && <div className="absolute -top-3 w-1.5 h-1.5 bg-ios-accent rounded-full shadow-glow-blue" />}
                        <User size={24} className={activeTab === Tab.PROFILE ? "drop-shadow-[0_0_10px_rgba(10,132,255,0.8)]" : ""} />
                    </button>
                </>
             ) : (
                /* Melodies Mode Navigation - Full Menu */
                <>
                     <button onClick={() => handleTabChange(Tab.LYRICS)} className={`relative flex flex-col items-center justify-center w-12 h-full transition-all duration-300 ${activeTab === Tab.LYRICS ? 'text-ios-accent -translate-y-2' : 'text-white/40'}`}>
                        {activeTab === Tab.LYRICS && <div className="absolute -top-3 w-1.5 h-1.5 bg-ios-accent rounded-full shadow-glow-blue" />}
                        <Music size={24} className={activeTab === Tab.LYRICS ? "drop-shadow-[0_0_10px_rgba(10,132,255,0.8)]" : ""} />
                     </button>
                     <button onClick={() => handleTabChange(Tab.SONGS)} className={`relative flex flex-col items-center justify-center w-12 h-full transition-all duration-300 ${activeTab === Tab.SONGS ? 'text-ios-accent -translate-y-2' : 'text-white/40'}`}>
                        {activeTab === Tab.SONGS && <div className="absolute -top-3 w-1.5 h-1.5 bg-ios-accent rounded-full shadow-glow-blue" />}
                        <Video size={24} className={activeTab === Tab.SONGS ? "drop-shadow-[0_0_10px_rgba(10,132,255,0.8)]" : ""} />
                     </button>
                     <button onClick={() => handleTabChange(Tab.FAVORITES)} className={`relative flex flex-col items-center justify-center w-12 h-full transition-all duration-300 ${activeTab === Tab.FAVORITES ? 'text-ios-accent -translate-y-2' : 'text-white/40'}`}>
                        {activeTab === Tab.FAVORITES && <div className="absolute -top-3 w-1.5 h-1.5 bg-ios-accent rounded-full shadow-glow-blue" />}
                        <Heart size={24} className={activeTab === Tab.FAVORITES ? "fill-current drop-shadow-[0_0_10px_rgba(10,132,255,0.8)]" : ""} />
                     </button>
                     <button onClick={() => handleTabChange(Tab.PROFILE)} className={`relative flex flex-col items-center justify-center w-12 h-full transition-all duration-300 ${activeTab === Tab.PROFILE ? 'text-ios-accent -translate-y-2' : 'text-white/40'}`}>
                        {activeTab === Tab.PROFILE && <div className="absolute -top-3 w-1.5 h-1.5 bg-ios-accent rounded-full shadow-glow-blue" />}
                        <User size={24} className={activeTab === Tab.PROFILE ? "drop-shadow-[0_0_10px_rgba(10,132,255,0.8)]" : ""} />
                     </button>
                </>
             )}
           </div>
         )}
      </main>
    </div>
  );
};

export default App;