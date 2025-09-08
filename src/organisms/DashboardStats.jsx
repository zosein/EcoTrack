import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import StatsCard from '../molecules/StatsCard';
import { BarChart2, Droplet, TrendingUp, Zap, ChevronLeft, ChevronRight } from 'react-feather';

const DashboardStats = ({ stats, loading = false, asCarousel = false, carouselInterval = 3500, slidesPerPage = 1 }) => {
  const trackRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [perPage, setPerPage] = useState(1);

  // Resolve responsive slidesPerPage ({ base, sm, md, lg, xl } | number)
  useEffect(() => {
    const resolve = () => {
      const val = typeof slidesPerPage === 'number' ? { base: slidesPerPage } : slidesPerPage || { base: 1 };
      const mq = (w) => window.matchMedia(`(min-width: ${w}px)`).matches;
      const next = mq(1280) && val.xl ? val.xl : mq(1024) && val.lg ? val.lg : mq(768) && val.md ? val.md : mq(640) && val.sm ? val.sm : (val.base || 1);
      setPerPage(Math.max(1, Number(next) || 1));
    };
    resolve();
    const onResize = () => resolve();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [slidesPerPage]);

  const getSlideMetrics = () => {
    const el = trackRef.current;
    if (!el) return { width: 0, slides: 0 };
    const children = Array.from(el.querySelectorAll('[data-slide="true"]'));
    const slides = children.length;
    if (slides === 0) return { width: 0, slides: 0 };
    if (slides === 1) return { width: children[0].clientWidth, slides: 1 };
    const w = children[1].offsetLeft - children[0].offsetLeft;
    return { width: w || children[0].clientWidth, slides };
  };

  const scrollToIndex = useCallback((index) => {
    const el = trackRef.current;
    if (!el) return;
    const { width, slides } = getSlideMetrics();
    const safeIndex = Math.max(0, Math.min(index, slides - 1));
    el.scrollTo({ left: safeIndex * width, behavior: reduceMotion ? 'auto' : 'smooth' });
  }, [reduceMotion]);

  const scrollBy = useCallback((dir = 1) => {
    const { slides } = getSlideMetrics();
    if (slides <= 1) return;
    const totalPages = Math.max(1, Math.ceil(slides / perPage));
    const currentPage = Math.floor(current / perPage);
    const nextPage = Math.max(0, Math.min(currentPage + dir, totalPages - 1));
    const nextIndex = nextPage * perPage;
    scrollToIndex(nextIndex);
  }, [current, scrollToIndex, perPage]);

  useEffect(() => {
  if (!asCarousel || reduceMotion) return;
    const el = trackRef.current;
    if (!el) return;
    const onScroll = () => {
      const { width, slides } = getSlideMetrics();
      if (!width || !slides) return;
      const idx = Math.round(el.scrollLeft / width);
      const page = Math.round(idx / perPage);
      const pageIndex = Math.max(0, Math.min(page, Math.ceil(slides / perPage) - 1));
      setCurrent(pageIndex * perPage);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [asCarousel, perPage, reduceMotion]);

  useEffect(() => {
    if (!asCarousel) return;
    const { slides } = getSlideMetrics();
    if (paused || slides <= perPage) return;
    const id = setInterval(() => {
      const totalPages = Math.ceil(slides / perPage);
      const currentPage = Math.floor(current / perPage);
      const nextPage = (currentPage + 1) % totalPages;
      scrollToIndex(nextPage * perPage);
    }, Math.max(1800, carouselInterval));
    return () => clearInterval(id);
  }, [asCarousel, paused, current, scrollToIndex, carouselInterval, perPage, reduceMotion]);

  if (loading) {
  if (asCarousel) {
      return (
        <div className="relative">
          <div ref={trackRef} className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2">
            {[1, 2, 3, 4].map((i) => (
        <div key={i} className="snap-start" style={{ flex: `0 0 ${100 / perPage}%`, minWidth: 240 }}>
                <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm p-6">
                  <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-1/2 mb-4 animate-pulse"></div>
                  <div className="h-8 bg-gray-200 dark:bg-gray-800 rounded w-3/4 animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white dark:bg-gray-900 rounded-xl shadow-sm p-6">
            <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-1/2 mb-4 animate-pulse"></div>
            <div className="h-8 bg-gray-200 dark:bg-gray-800 rounded w-3/4 animate-pulse"></div>
          </div>
        ))}
      </div>
    );
  }

  const statsData = [
    {
      title: "Pegada de Carbono",
      value: typeof stats?.carbon_footprint === 'number' ? stats.carbon_footprint.toFixed(2) : '0',
      unit: "kg CO₂",
      icon: <Droplet />,
      variant: "danger",
      trend: typeof stats?.trends?.carbon_footprint === 'number' ? stats.trends.carbon_footprint : undefined,
    },
    {
      title: "Total Consumido",
      value: typeof stats?.total_consumption === 'number' ? stats.total_consumption.toFixed(2) : '0',
      unit: "unidades",
      icon: <BarChart2 />,
      variant: "info",
      trend: typeof stats?.trends?.total_consumption === 'number' ? stats.trends.total_consumption : undefined,
    },
    {
      title: "Consumo Médio",
      value: Array.isArray(stats?.statistics) && stats.statistics.length > 0
        ? (
            stats.statistics.reduce((sum, stat) => sum + (Number(stat.average) || 0), 0) /
            stats.statistics.length
          ).toFixed(2)
        : '0',
      unit: "por dia",
      icon: <TrendingUp />,
      variant: "success",
      trend: typeof stats?.trends?.average_consumption === 'number' ? stats.trends.average_consumption : undefined,
    },
    {
      title: "Tipos Monitorados",
      value: Array.isArray(stats?.statistics) ? String(stats.statistics.length) : '0',
      unit: "categorias",
      icon: <Zap />,
      variant: "warning",
      trend: typeof stats?.trends?.monitored_types === 'number' ? stats.trends.monitored_types : undefined,
    }
  ];

  if (asCarousel) {
    return (
      <div 
        className="relative"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="hidden sm:block">
          <button aria-label="Anterior" onClick={() => scrollBy(-1)} className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white dark:bg-gray-900 shadow border border-gray-200 dark:border-gray-800 hover:bg-gray-50">
            <ChevronLeft size={20} />
          </button>
          <button aria-label="Próximo" onClick={() => scrollBy(1)} className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white dark:bg-gray-900 shadow border border-gray-200 dark:border-gray-800 hover:bg-gray-50">
            <ChevronRight size={20} />
          </button>
        </div>
        <div ref={trackRef} className="flex gap-3 sm:gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth pb-2 -mx-1 px-1 sm:mx-0 sm:px-0" role="region" aria-roledescription="carrossel" aria-label="Indicadores de sustentabilidade">
          {statsData.map((stat, index) => (
            <div key={index} className="snap-start" data-slide="true" style={{ flex: `0 0 ${100 / perPage}%`, minWidth: 240 }}>
              <StatsCard
                title={stat.title}
                value={stat.value}
                unit={stat.unit}
                icon={stat.icon}
                variant={stat.variant}
                trend={stat.trend}
              />
            </div>
          ))}
        </div>
    <div className="mt-3 flex items-center justify-center gap-2">
          {Array.from({ length: Math.max(1, Math.ceil(statsData.length / perPage)) }).map((_, pageIdx) => (
            <button
              key={pageIdx}
              aria-label={`Ir para página ${pageIdx + 1}`}
      className={`h-2.5 rounded-full transition-all ${Math.floor(current / perPage) === pageIdx ? 'w-6 bg-emerald-600' : 'w-2.5 bg-gray-300 dark:bg-gray-700 hover:bg-gray-400'} touch-manipulation`}
              onClick={() => scrollToIndex(pageIdx * perPage)}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statsData.map((stat, index) => (
        <StatsCard
          key={index}
          title={stat.title}
          value={stat.value}
          unit={stat.unit}
          icon={stat.icon}
          variant={stat.variant}
          trend={stat.trend}
        />
      ))}
    </div>
  );
};

export default DashboardStats;
