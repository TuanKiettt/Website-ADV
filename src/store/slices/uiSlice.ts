import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UiState {
  isMobileMenuOpen: boolean;
  activeNavHref: string;
  heroSlideIndex: number;
}

const initialState: UiState = {
  isMobileMenuOpen: false,
  activeNavHref: "#home",
  heroSlideIndex: 0,
};

const TOTAL_HERO_SLIDES = 3;

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleMobileMenu: (state) => {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    setMobileMenuOpen: (state, action: PayloadAction<boolean>) => {
      state.isMobileMenuOpen = action.payload;
    },
    setActiveNavHref: (state, action: PayloadAction<string>) => {
      state.activeNavHref = action.payload;
      state.isMobileMenuOpen = false;
    },
    nextHeroSlide: (state) => {
      state.heroSlideIndex = (state.heroSlideIndex + 1) % TOTAL_HERO_SLIDES;
    },
    prevHeroSlide: (state) => {
      state.heroSlideIndex =
        (state.heroSlideIndex - 1 + TOTAL_HERO_SLIDES) % TOTAL_HERO_SLIDES;
    },
  },
});

export const {
  toggleMobileMenu,
  setMobileMenuOpen,
  setActiveNavHref,
  nextHeroSlide,
  prevHeroSlide,
} = uiSlice.actions;
export default uiSlice.reducer;
