'use client';

import React, { useState, useEffect } from 'react';
import { Download, Link as LinkIcon, Settings, Info, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function VideoDownloader() {
  const [url, setUrl] = useState('');
  const [quality, setQuality] = useState('max');
  const [removeWatermark, setRemoveWatermark] = useState(true);
  const [status, setStatus] = useState<'idle' | 'fetching' | 'downloading' | 'success' | 'error'>('idle');
  const [progress, setProgress] = useState(0);
  const [downloadedSize, setDownloadedSize] = useState(0);
  const [totalSize, setTotalSize] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    // Check for URL parameter (from bookmarklet)
    const urlParams = new URLSearchParams(window.location.search);
    const urlParam = urlParams.get('url');
    if (urlParam) {
      setUrl(urlParam);
    }
  }, []);

  const handleDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) {
      setErrorMessage('Please enter a valid video URL');
      setStatus('error');
      return;
    }

    setStatus('fetching');
    setErrorMessage('');
    setProgress(0);
    setDownloadedSize(0);
    setTotalSize(0);

    try {
      // Simulate API call to fetch video info
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setStatus('downloading');
      
      // Simulate download progress
      const mockTotalSize = Math.floor(Math.random() * 50 + 10) * 1024 * 1024; // 10MB to 60MB
      setTotalSize(mockTotalSize);
      
      let currentDownloaded = 0;
      const interval = setInterval(() => {
        const chunk = Math.floor(Math.random() * 2 + 1) * 1024 * 1024; // 1MB to 3MB chunks
        currentDownloaded += chunk;
        
        if (currentDownloaded >= mockTotalSize) {
          currentDownloaded = mockTotalSize;
          clearInterval(interval);
          setStatus('success');
        }
        
        setDownloadedSize(currentDownloaded);
        setProgress(Math.round((currentDownloaded / mockTotalSize) * 100));
      }, 500);

    } catch (err) {
      setStatus('error');
      setErrorMessage('An error occurred during download. Please try again.');
    }
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <main className="max-w-3xl mx-auto px-6 py-12 md:py-24">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-600 text-white mb-6 shadow-lg shadow-indigo-200">
            <Download size={32} strokeWidth={2.5} />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 mb-4">
            Video Downloader
          </h1>
          <p className="text-lg text-zinc-500 max-w-xl mx-auto">
            Download videos from your favorite platforms. Fast, lightweight, and secure.
          </p>
        </header>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-xl shadow-zinc-200/50 border border-zinc-100 overflow-hidden">
          <div className="p-6 md:p-10">
            <form onSubmit={handleDownload} className="space-y-8">
              {/* URL Input */}
              <div className="space-y-2">
                <label htmlFor="url" className="block text-sm font-medium text-zinc-700 ml-1">
                  Video URL
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-400">
                    <LinkIcon size={20} />
                  </div>
                  <input
                    type="url"
                    id="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Paste YouTube, TikTok, or Instagram URL here..."
                    className="block w-full pl-11 pr-4 py-4 bg-zinc-50 border border-zinc-200 rounded-2xl text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                    required
                  />
                </div>
              </div>

              {/* Options Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Quality Selection */}
                <div className="space-y-2">
                  <label htmlFor="quality" className="block text-sm font-medium text-zinc-700 ml-1">
                    Video Quality
                  </label>
                  <div className="relative">
                    <select
                      id="quality"
                      value={quality}
                      onChange={(e) => setQuality(e.target.value)}
                      className="block w-full pl-4 pr-10 py-3.5 bg-zinc-50 border border-zinc-200 rounded-2xl text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent appearance-none transition-all duration-200"
                    >
                      <option value="max">Maximum Available</option>
                      <option value="1080p">1080p (Full HD)</option>
                      <option value="720p">720p (HD)</option>
                      <option value="480p">480p (SD)</option>
                      <option value="360p">360p (Low)</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-zinc-400">
                      <Settings size={18} />
                    </div>
                  </div>
                </div>

                {/* Watermark Toggle */}
                <div className="space-y-2 flex flex-col justify-center">
                  <label className="block text-sm font-medium text-zinc-700 ml-1 mb-2 md:mb-0">
                    Additional Options
                  </label>
                  <label className="flex items-center cursor-pointer group mt-1">
                    <div className="relative">
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={removeWatermark}
                        onChange={(e) => setRemoveWatermark(e.target.checked)}
                      />
                      <div className={`block w-12 h-7 rounded-full transition-colors duration-300 ease-in-out ${removeWatermark ? 'bg-indigo-500' : 'bg-zinc-200'}`}></div>
                      <div className={`absolute left-1 top-1 bg-white w-5 h-5 rounded-full transition-transform duration-300 ease-in-out ${removeWatermark ? 'transform translate-x-5' : ''}`}></div>
                    </div>
                    <span className="ml-3 text-sm font-medium text-zinc-700 group-hover:text-zinc-900 transition-colors">
                      Remove Watermark (TikTok)
                    </span>
                  </label>
                </div>
              </div>

              {/* Download Button */}
              <button
                type="submit"
                disabled={status === 'fetching' || status === 'downloading'}
                className="w-full flex items-center justify-center py-4 px-8 border border-transparent rounded-2xl shadow-sm text-base font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                {status === 'fetching' ? (
                  <>
                    <Loader2 className="animate-spin mr-2" size={20} />
                    Fetching Video Info...
                  </>
                ) : status === 'downloading' ? (
                  <>
                    <Loader2 className="animate-spin mr-2" size={20} />
                    Downloading...
                  </>
                ) : (
                  <>
                    <Download className="mr-2" size={20} />
                    Download Video
                  </>
                )}
              </button>
            </form>

            {/* Status & Progress Area */}
            {status !== 'idle' && (
              <div className="mt-8 pt-8 border-t border-zinc-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {status === 'error' && (
                  <div className="flex items-start p-4 bg-red-50 text-red-800 rounded-2xl border border-red-100">
                    <AlertCircle className="shrink-0 mr-3 mt-0.5 text-red-500" size={20} />
                    <div>
                      <h4 className="text-sm font-semibold">Download Failed</h4>
                      <p className="text-sm mt-1 text-red-700">{errorMessage}</p>
                    </div>
                  </div>
                )}

                {status === 'success' && (
                  <div className="flex items-start p-4 bg-emerald-50 text-emerald-800 rounded-2xl border border-emerald-100">
                    <CheckCircle2 className="shrink-0 mr-3 mt-0.5 text-emerald-500" size={20} />
                    <div>
                      <h4 className="text-sm font-semibold">Download Complete!</h4>
                      <p className="text-sm mt-1 text-emerald-700">Your video has been successfully downloaded.</p>
                      <button 
                        onClick={() => setStatus('idle')}
                        className="mt-3 text-sm font-medium text-emerald-600 hover:text-emerald-700 underline underline-offset-2"
                      >
                        Download another video
                      </button>
                    </div>
                  </div>
                )}

                {status === 'downloading' && (
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm font-medium text-zinc-700 mb-1">
                      <span>Downloading...</span>
                      <span>{progress}%</span>
                    </div>
                    <div className="w-full bg-zinc-100 rounded-full h-3 overflow-hidden">
                      <div 
                        className="bg-indigo-500 h-3 rounded-full transition-all duration-300 ease-out relative overflow-hidden"
                        style={{ width: `${progress}%` }}
                      >
                        <div className="absolute inset-0 bg-white/20 w-full h-full animate-[shimmer_1s_infinite_linear] -translate-x-full" style={{ backgroundImage: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)' }}></div>
                      </div>
                    </div>
                    <div className="flex justify-between text-xs text-zinc-500 font-mono">
                      <span>{formatBytes(downloadedSize)}</span>
                      <span>{formatBytes(totalSize)}</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
          
          {/* Footer Note */}
          <div className="bg-zinc-50 p-6 border-t border-zinc-100">
            <div className="flex items-start text-sm text-zinc-500">
              <Info className="shrink-0 mr-2 mt-0.5 text-zinc-400" size={16} />
              <p>
                By using this service, you agree to respect the copyright of the content owners. This tool is intended for personal use only. A backend service (like yt-dlp) is required to process the actual video downloads due to CORS and platform protections.
              </p>
            </div>
          </div>
        </div>

        {/* Bookmarklet Section */}
        <div className="mt-12 text-center">
          <h3 className="text-lg font-semibold text-zinc-900 mb-2">Quick Download Bookmarklet</h3>
          <p className="text-sm text-zinc-500 mb-4">Drag this button to your bookmarks bar. Click it while watching a video to download instantly.</p>
          <a 
            href="javascript:(function(){window.open(window.location.origin+'/?url='+encodeURIComponent(window.location.href),'_blank');})();"
            className="inline-flex items-center px-4 py-2 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-sm font-medium rounded-lg transition-colors border border-zinc-200"
            onClick={(e) => e.preventDefault()}
          >
            <LinkIcon size={16} className="mr-2" />
            Download Video
          </a>
        </div>
      </main>
    </div>
  );
}
