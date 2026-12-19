"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ROOMS } from "@/data/rooms";
import type { BookingPopKind, StayState } from "@/types/crystal";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMotionEffects } from "@/hooks/useMotionEffects";
import { OpeningCurtain } from "@/components/layout/OpeningCurtain";
import { Header } from "@/components/layout/Header";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { BookingWidget } from "@/components/booking/BookingWidget";
import { BookingForm } from "@/components/booking/BookingForm";
import { MobileBookingModal } from "@/components/booking/MobileBookingModal";
import { Introduction } from "@/components/sections/Introduction";
import { Rooms } from "@/components/sections/Rooms";
import { RoomModal } from "@/components/rooms/RoomModal";
import { Dining } from "@/components/sections/Dining";
import { Experiences } from "@/components/sections/Experiences";
import { Amenities } from "@/components/sections/Amenities";
import { Location } from "@/components/sections/Location";
import { FinalCTA } from "@/components/sections/FinalCTA";

export function CrystalApp() {
  const reduced = useReducedMotion();
  useMotionEffects(reduced);

  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [roomModalIndex, setRoomModalIndex] = useState<number | null>(null);
  const [bookModalOpen, setBookModalOpen] = useState(false);

  const [stay, setStay] = useState<StayState>({
    checkIn: null,
    checkOut: null,
    adults: 2,
    children: 0,
    rooms: 1,
  });
  const [calOffset, setCalOffset] = useState(0);
  const [popKind, setPopKind] = useState<BookingPopKind>(null);
  const [resultKind, setResultKind] = useState<
    "missing-dates" | "ready" | null
  >(null);

  const scrollTimerRef = useRef<number | null>(null);

  const handleReady = useCallback(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("ready", ready);
    return () => {
      document.body.classList.remove("ready");
    };
  }, [ready]);

  useEffect(() => {
    const locked = menuOpen || bookModalOpen || roomModalIndex !== null;
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, bookModalOpen, roomModalIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (roomModalIndex !== null) {
        setRoomModalIndex(null);
      } else if (bookModalOpen) {
        setBookModalOpen(false);
        setPopKind(null);
      } else {
        setPopKind(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [roomModalIndex, bookModalOpen]);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  const openBookModal = useCallback(() => {
    setBookModalOpen(true);
    setPopKind("dates");
  }, []);

  const closeBookModal = useCallback(() => {
    setBookModalOpen(false);
    setPopKind(null);
  }, []);

  const goBooking = useCallback(() => {
    if (window.innerWidth <= 720) {
      openBookModal();
      return;
    }
    const bookingEl = document.getElementById("booking");
    bookingEl?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "center",
    });
    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
    }
    scrollTimerRef.current = window.setTimeout(
      () => {
        setPopKind("dates");
      },
      reduced ? 0 : 650
    );
  }, [openBookModal, reduced]);

  const handleTogglePop = useCallback((kind: "dates" | "guests") => {
    setPopKind((prev) => (prev === kind ? null : kind));
  }, []);

  const handlePickDate = useCallback((date: Date) => {
    setStay((prev) => {
      if (
        !prev.checkIn ||
        (prev.checkIn && prev.checkOut) ||
        date <= prev.checkIn
      ) {
        return { ...prev, checkIn: date, checkOut: null };
      }
      return { ...prev, checkOut: date };
    });
    setResultKind(null);
  }, []);

  const handleClearDates = useCallback(() => {
    setStay((prev) => ({ ...prev, checkIn: null, checkOut: null }));
  }, []);

  const handleUpdateGuests = useCallback(
    (key: "adults" | "children" | "rooms", delta: number) => {
      setStay((prev) => {
        const next = { ...prev, [key]: prev[key] + delta };
        const totalGuests = next.adults + next.children;
        if (next.rooms > totalGuests) {
          next.rooms = Math.max(1, totalGuests);
        }
        return next;
      });
      setResultKind(null);
    },
    []
  );

  const handleSubmitBooking = useCallback(() => {
    if (!stay.checkIn || !stay.checkOut) {
      setPopKind("dates");
      setResultKind("missing-dates");
      return;
    }
    setPopKind(null);
    setResultKind("ready");
  }, [stay.checkIn, stay.checkOut]);

  return (
    <>
      <OpeningCurtain reduced={reduced} onReady={handleReady} />
      <Header
        menuOpen={menuOpen}
        onOpenMenu={() => setMenuOpen(true)}
        onBookClick={goBooking}
      />
      <MobileMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        onBookClick={goBooking}
      />

      <main id="top">
        <Hero onBookClick={goBooking} />
        <BookingWidget
          stay={stay}
          calOffset={calOffset}
          popKind={popKind}
          resultKind={resultKind}
          reduced={reduced}
          onOpenMobileModal={openBookModal}
          onTogglePop={handleTogglePop}
          onOpenDates={() => setPopKind("dates")}
          onClosePop={() => setPopKind(null)}
          onChangeOffset={setCalOffset}
          onPickDate={handlePickDate}
          onClearDates={handleClearDates}
          onUpdateGuests={handleUpdateGuests}
          onSubmit={handleSubmitBooking}
        />
        <Introduction />
        <Rooms reduced={reduced} onExploreRoom={setRoomModalIndex} />
        <Dining onBookClick={goBooking} />
        <Experiences />
        <Amenities />
        <Location />
        <FinalCTA onBookClick={goBooking} />
      </main>

      <Footer />

      <MobileBookingModal isOpen={bookModalOpen} onClose={closeBookModal}>
        <BookingForm
          stay={stay}
          calOffset={calOffset}
          popKind={popKind}
          resultKind={resultKind}
          reduced={reduced}
          onTogglePop={handleTogglePop}
          onOpenDates={() => setPopKind("dates")}
          onClosePop={() => setPopKind(null)}
          onChangeOffset={setCalOffset}
          onPickDate={handlePickDate}
          onClearDates={handleClearDates}
          onUpdateGuests={handleUpdateGuests}
          onSubmit={handleSubmitBooking}
        />
      </MobileBookingModal>

      <RoomModal
        room={roomModalIndex !== null ? ROOMS[roomModalIndex] : null}
        roomIndex={roomModalIndex ?? 0}
        onClose={() => setRoomModalIndex(null)}
        onBookClick={goBooking}
      />
    </>
  );
}
