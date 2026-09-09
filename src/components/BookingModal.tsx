import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Calendar,
  Users,
  Check,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Sparkles,
  Car,
  Printer
} from 'lucide-react';
import { ROOMS_DATA, HOTEL_INFO } from '../data/hotelData';
import { Room, BookingState, ConfirmedBooking } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialParams?: Partial<BookingState>;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialParams,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);

  const today = new Date();
  const defaultIn = new Date(today.setDate(today.getDate() + 1)).toISOString().split('T')[0];
  const defaultOut = new Date(today.setDate(today.getDate() + 3)).toISOString().split('T')[0];

  const [booking, setBooking] = useState<BookingState>({
    checkIn: initialParams?.checkIn || defaultIn,
    checkOut: initialParams?.checkOut || defaultOut,
    adults: initialParams?.adults || 2,
    children: initialParams?.children || 0,
    roomsCount: initialParams?.roomsCount || 1,
    selectedRoomId: initialParams?.selectedRoomId || ROOMS_DATA[0].id,
    civility: 'M.',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    specialRequests: '',
    arrivalTime: '15h00 - 18h00',
    airportTransfer: false,
    breakfastIncluded: true,
  });

  const [confirmedBooking, setConfirmedBooking] = useState<ConfirmedBooking | null>(null);

  useEffect(() => {
    if (initialParams) {
      setBooking((prev) => ({
        ...prev,
        ...initialParams,
      }));
    }
  }, [initialParams]);

  // Escape key handler
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const selectedRoom: Room =
    ROOMS_DATA.find((r) => r.id === booking.selectedRoomId) || ROOMS_DATA[0];

  const calculateNights = () => {
    const start = new Date(booking.checkIn);
    const end = new Date(booking.checkOut);
    const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  };

  const nights = calculateNights();
  const roomTotalFcfa = selectedRoom.priceFcfa * nights * booking.roomsCount;
  const transferPriceFcfa = booking.airportTransfer ? 35000 : 0;
  const servicesTotalFcfa = transferPriceFcfa;
  const subtotalFcfa = roomTotalFcfa + servicesTotalFcfa;
  const taxRate = 0.05;
  const taxesFcfa = Math.round(subtotalFcfa * taxRate);
  const totalFcfa = subtotalFcfa + taxesFcfa;
  const totalEur = Math.round(totalFcfa / HOTEL_INFO.eurExchangeRate);

  const handleConfirmReservation = () => {
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const reference = `ELEA-2026-ABJ-${randomCode}`;

    const confirmed: ConfirmedBooking = {
      ...booking,
      reference,
      nights,
      roomRateFcfa: selectedRoom.priceFcfa,
      totalRoomFcfa: roomTotalFcfa,
      servicesTotalFcfa,
      taxesFcfa,
      totalFcfa,
      totalEur,
      createdAt: new Date().toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setConfirmedBooking(confirmed);
    setCurrentStep(5);
  };

  const resetFlow = () => {
    setCurrentStep(1);
    setConfirmedBooking(null);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="booking-flow-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-10"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative bg-[#FAF8F5] text-[#181B1E] w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden my-auto border border-[#E7DFD5] flex flex-col max-h-[94vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Header Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E7DFD5] bg-white sticky top-0 z-20">
              <div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A880] font-medium block">
                  Moteur de Réservation Officiel
                </span>
                <h2 className="font-serif text-xl sm:text-2xl text-[#181B1E] font-normal">
                  {currentStep === 5 ? 'Réservation Confirmée' : 'Votre Séjour à Maison Éléa'}
                </h2>
              </div>

              <button
                onClick={onClose}
                className="p-2 text-[#70747A] hover:text-[#181B1E] hover:bg-[#FAF8F5] rounded-full transition-colors cursor-pointer"
                aria-label="Fermer la réservation"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Step Progression Indicator (Steps 1 to 4) */}
            {currentStep < 5 && (
              <div className="bg-[#F5F1EB] px-6 py-3 border-b border-[#E7DFD5] overflow-x-auto">
                <div className="flex items-center justify-between min-w-[500px] text-xs">
                  {[
                    { step: 1, label: 'Dates & Voyageurs' },
                    { step: 2, label: 'Choix de la Chambre' },
                    { step: 3, label: 'Vos Coordonnées' },
                    { step: 4, label: 'Récapitulatif & Validation' },
                  ].map((item) => (
                    <div key={item.step} className="flex items-center space-x-2">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-xs font-semibold transition-colors duration-300 ${
                          currentStep === item.step
                            ? 'bg-[#181B1E] text-white'
                            : currentStep > item.step
                            ? 'bg-[#C5A880] text-[#181B1E]'
                            : 'bg-[#E7DFD5] text-[#70747A]'
                        }`}
                      >
                        {currentStep > item.step ? <Check className="w-3.5 h-3.5" /> : item.step}
                      </div>
                      <span
                        className={`tracking-wider uppercase text-[10px] font-medium ${
                          currentStep === item.step
                            ? 'text-[#181B1E] font-bold'
                            : 'text-[#70747A]'
                        }`}
                      >
                        {item.label}
                      </span>
                      {item.step < 4 && <span className="text-[#D9CFBE] px-2">›</span>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Content Body */}
            <div className="overflow-y-auto p-6 sm:p-8 flex-1 space-y-6">
              <AnimatePresence mode="wait">
                {/* STEP 1: Dates & Voyageurs */}
                {currentStep === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="border-b border-[#E7DFD5] pb-4">
                      <h3 className="font-serif text-2xl text-[#181B1E]">
                        Sélectionnez vos dates de séjour
                      </h3>
                      <p className="text-xs text-[#70747A] mt-1">
                        Arrivée dès 15h00 • Départ jusqu’à 12h00 • Annulation gratuite jusqu’à 48h
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 bg-white rounded-xl border border-[#E7DFD5] space-y-2">
                        <label
                          htmlFor="step1-checkin"
                          className="text-[10px] uppercase tracking-[0.2em] text-[#70747A] font-medium flex items-center space-x-2 cursor-pointer"
                        >
                          <Calendar className="w-4 h-4 text-[#C5A880]" />
                          <span>Date d’Arrivée</span>
                        </label>
                        <input
                          type="date"
                          id="step1-checkin"
                          value={booking.checkIn}
                          min={new Date().toISOString().split('T')[0]}
                          onChange={(e) => setBooking({ ...booking, checkIn: e.target.value })}
                          className="w-full p-2 text-sm font-medium bg-[#FAF8F5] border border-[#E7DFD5] rounded-lg cursor-pointer"
                        />
                      </div>

                      <div className="p-4 bg-white rounded-xl border border-[#E7DFD5] space-y-2">
                        <label
                          htmlFor="step1-checkout"
                          className="text-[10px] uppercase tracking-[0.2em] text-[#70747A] font-medium flex items-center space-x-2 cursor-pointer"
                        >
                          <Calendar className="w-4 h-4 text-[#C5A880]" />
                          <span>Date de Départ</span>
                        </label>
                        <input
                          type="date"
                          id="step1-checkout"
                          value={booking.checkOut}
                          min={booking.checkIn}
                          onChange={(e) => setBooking({ ...booking, checkOut: e.target.value })}
                          className="w-full p-2 text-sm font-medium bg-[#FAF8F5] border border-[#E7DFD5] rounded-lg cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* Voyageurs selection */}
                    <div className="p-5 bg-white rounded-xl border border-[#E7DFD5] space-y-4">
                      <h4 className="font-serif text-lg text-[#181B1E] flex items-center space-x-2">
                        <Users className="w-4 h-4 text-[#C5A880]" />
                        <span>Voyageurs & Chambres</span>
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                        <div className="p-3 bg-[#FAF8F5] rounded-lg border border-[#E7DFD5] flex items-center justify-between">
                          <div>
                            <div className="text-xs font-semibold text-[#181B1E]">Adultes</div>
                            <div className="text-[10px] text-[#70747A]">Dès 13 ans</div>
                          </div>
                          <select
                            value={booking.adults}
                            onChange={(e) => setBooking({ ...booking, adults: Number(e.target.value) })}
                            className="bg-white border border-[#E7DFD5] text-xs font-medium px-3 py-1.5 rounded"
                          >
                            {[1, 2, 3, 4, 5, 6].map((num) => (
                              <option key={num} value={num}>{num}</option>
                            ))}
                          </select>
                        </div>

                        <div className="p-3 bg-[#FAF8F5] rounded-lg border border-[#E7DFD5] flex items-center justify-between">
                          <div>
                            <div className="text-xs font-semibold text-[#181B1E]">Enfants</div>
                            <div className="text-[10px] text-[#70747A]">0 à 12 ans</div>
                          </div>
                          <select
                            value={booking.children}
                            onChange={(e) => setBooking({ ...booking, children: Number(e.target.value) })}
                            className="bg-white border border-[#E7DFD5] text-xs font-medium px-3 py-1.5 rounded"
                          >
                            {[0, 1, 2, 3, 4].map((num) => (
                              <option key={num} value={num}>{num}</option>
                            ))}
                          </select>
                        </div>

                        <div className="p-3 bg-[#FAF8F5] rounded-lg border border-[#E7DFD5] flex items-center justify-between">
                          <div>
                            <div className="text-xs font-semibold text-[#181B1E]">Chambres</div>
                            <div className="text-[10px] text-[#70747A]">Nombre d'alcôves</div>
                          </div>
                          <select
                            value={booking.roomsCount}
                            onChange={(e) => setBooking({ ...booking, roomsCount: Number(e.target.value) })}
                            className="bg-white border border-[#E7DFD5] text-xs font-medium px-3 py-1.5 rounded"
                          >
                            {[1, 2, 3, 4].map((num) => (
                              <option key={num} value={num}>{num}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Stay Duration Preview */}
                    <div className="p-4 rounded-xl bg-[#FAF5EE] border border-[#E7DFD5] flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Sparkles className="w-4 h-4 text-[#C5A880]" />
                        <span className="text-xs text-[#181B1E] font-medium">
                          Durée de votre escapade : <strong>{nights} nuit{nights > 1 ? 's' : ''}</strong>
                        </span>
                      </div>
                      <span className="text-xs text-[#70747A]">
                        Du {new Date(booking.checkIn).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })} au {new Date(booking.checkOut).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: Choix de la Chambre */}
                {currentStep === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="border-b border-[#E7DFD5] pb-4">
                      <h3 className="font-serif text-2xl text-[#181B1E]">
                        Choisissez votre alcôve ou suite
                      </h3>
                      <p className="text-xs text-[#70747A] mt-1">
                        Tous nos tarifs incluent le petit-déjeuner gastronomique et l’accès aux espaces bien-être
                      </p>
                    </div>

                    <div className="space-y-4">
                      {ROOMS_DATA.map((room) => {
                        const isSelected = booking.selectedRoomId === room.id;
                        const roomTotal = room.priceFcfa * nights * booking.roomsCount;

                        return (
                          <div
                            key={room.id}
                            onClick={() => setBooking({ ...booking, selectedRoomId: room.id })}
                            className={`p-5 rounded-xl border transition-all duration-300 cursor-pointer flex flex-col md:flex-row gap-5 items-center ${
                              isSelected
                                ? 'bg-white border-[#C5A880] ring-2 ring-[#C5A880]/30 shadow-md'
                                : 'bg-white/80 border-[#E7DFD5] hover:border-[#C5A880]/60'
                            }`}
                          >
                            <div className="w-full md:w-44 h-32 rounded-lg overflow-hidden shrink-0">
                              <img
                                src={room.images[0]}
                                alt={room.name}
                                className="w-full h-full object-cover"
                              />
                            </div>

                            <div className="flex-1 space-y-1.5 w-full">
                              <div className="flex items-center space-x-2">
                                <span className="text-[10px] uppercase tracking-widest text-[#C5A880] font-semibold">
                                  {room.category}
                                </span>
                                <span className="text-xs text-[#70747A]">• {room.surface} m²</span>
                                <span className="text-xs text-[#70747A]">• {room.view}</span>
                              </div>

                              <h4 className="font-serif text-xl font-medium text-[#181B1E]">
                                {room.name}
                              </h4>

                              <p className="text-xs text-[#55585D] line-clamp-2">
                                {room.shortDesc}
                              </p>

                              <div className="flex flex-wrap gap-2 pt-1 text-[11px] text-[#70747A]">
                                <span>{room.bedType}</span>
                              </div>
                            </div>

                            <div className="text-right shrink-0 w-full md:w-auto flex md:flex-col justify-between items-end border-t md:border-t-0 pt-3 md:pt-0 border-[#E7DFD5]">
                              <div>
                                <div className="font-serif text-lg md:text-xl font-bold text-[#181B1E]">
                                  {room.priceFcfa.toLocaleString('fr-FR')} FCFA
                                </div>
                                <div className="text-[10px] text-[#70747A]">
                                  / nuitée ({nights} nuits = {roomTotal.toLocaleString('fr-FR')} FCFA)
                                </div>
                              </div>

                              <div
                                className={`mt-2 px-4 py-1.5 text-[11px] uppercase tracking-wider font-semibold rounded ${
                                  isSelected
                                    ? 'bg-[#181B1E] text-white'
                                    : 'border border-[#E7DFD5] text-[#181B1E]'
                                }`}
                              >
                                {isSelected ? 'Sélectionné' : 'Sélectionner'}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* STEP 3: Coordonnées & Options */}
                {currentStep === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="border-b border-[#E7DFD5] pb-4">
                      <h3 className="font-serif text-2xl text-[#181B1E]">
                        Coordonnées du voyageur principal
                      </h3>
                      <p className="text-xs text-[#70747A] mt-1">
                        Ces informations permettront à notre gouvernante et majordome de préparer votre accueil
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="booking-civility" className="text-[10px] uppercase tracking-wider text-[#70747A] font-medium block mb-1">
                          Civilité *
                        </label>
                        <select
                          id="booking-civility"
                          value={booking.civility}
                          onChange={(e) => setBooking({ ...booking, civility: e.target.value })}
                          className="w-full p-2.5 bg-white border border-[#E7DFD5] rounded-lg text-xs font-medium"
                        >
                          <option value="M.">Monsieur (M.)</option>
                          <option value="Mme">Madame (Mme)</option>
                          <option value="Dr">Docteur (Dr)</option>
                          <option value="S.E.">Son Excellence (S.E.)</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="booking-firstname" className="text-[10px] uppercase tracking-wider text-[#70747A] font-medium block mb-1">
                          Prénom *
                        </label>
                        <input
                          type="text"
                          id="booking-firstname"
                          placeholder="Ex: Alexandre"
                          value={booking.firstName}
                          onChange={(e) => setBooking({ ...booking, firstName: e.target.value })}
                          className="w-full p-2.5 bg-white border border-[#E7DFD5] rounded-lg text-xs"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="booking-lastname" className="text-[10px] uppercase tracking-wider text-[#70747A] font-medium block mb-1">
                          Nom de famille *
                        </label>
                        <input
                          type="text"
                          id="booking-lastname"
                          placeholder="Ex: Koffi"
                          value={booking.lastName}
                          onChange={(e) => setBooking({ ...booking, lastName: e.target.value })}
                          className="w-full p-2.5 bg-white border border-[#E7DFD5] rounded-lg text-xs"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="booking-email" className="text-[10px] uppercase tracking-wider text-[#70747A] font-medium block mb-1">
                          Adresse Email de confirmation *
                        </label>
                        <input
                          type="email"
                          id="booking-email"
                          placeholder="votre.email@domaine.com"
                          value={booking.email}
                          onChange={(e) => setBooking({ ...booking, email: e.target.value })}
                          className="w-full p-2.5 bg-white border border-[#E7DFD5] rounded-lg text-xs"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="booking-phone" className="text-[10px] uppercase tracking-wider text-[#70747A] font-medium block mb-1">
                          Numéro de Téléphone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          id="booking-phone"
                          placeholder="+225 07 00 00 00 00"
                          value={booking.phone}
                          onChange={(e) => setBooking({ ...booking, phone: e.target.value })}
                          className="w-full p-2.5 bg-white border border-[#E7DFD5] rounded-lg text-xs font-mono"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="booking-arrival" className="text-[10px] uppercase tracking-wider text-[#70747A] font-medium block mb-1">
                          Heure estimée d’arrivée
                        </label>
                        <select
                          id="booking-arrival"
                          value={booking.arrivalTime}
                          onChange={(e) => setBooking({ ...booking, arrivalTime: e.target.value })}
                          className="w-full p-2.5 bg-white border border-[#E7DFD5] rounded-lg text-xs font-medium"
                        >
                          <option value="15h00 - 18h00">15h00 - 18h00 (Arrivée standard)</option>
                          <option value="18h00 - 21h00">18h00 - 21h00 (Arrivée en soirée)</option>
                          <option value="21h00 - 00h00">21h00 - 00h00 (Arrivée tardive)</option>
                          <option value="Matinée (Early Check-in sur demande)">Early check-in (selon disponibilité)</option>
                        </select>
                      </div>
                    </div>

                    {/* Options & Concierge Services */}
                    <div className="space-y-3 pt-4 border-t border-[#E7DFD5]">
                      <span className="text-[10px] uppercase tracking-widest text-[#70747A] font-semibold block">
                        Options Exclusives du Séjour
                      </span>

                      <div
                        onClick={() => setBooking({ ...booking, airportTransfer: !booking.airportTransfer })}
                        className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${
                          booking.airportTransfer
                            ? 'bg-[#FAF5EE] border-[#C5A880]'
                            : 'bg-white border-[#E7DFD5]'
                        }`}
                      >
                        <div className="flex items-start space-x-3">
                          <Car className="w-5 h-5 text-[#C5A880] shrink-0 mt-0.5" />
                          <div>
                            <div className="text-xs font-semibold text-[#181B1E]">
                              Transfert VIP Aéroport Félix-Houphouët-Boigny
                            </div>
                            <div className="text-[11px] text-[#70747A]">
                              Berline avec chauffeur privé et accueil personnalisé en salle d’arrivée
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="font-serif text-sm font-semibold text-[#181B1E]">
                            +35 000 FCFA
                          </span>
                          <div className="text-[10px] text-[#C5A880] font-medium">
                            {booking.airportTransfer ? 'Inclus' : 'Ajouter'}
                          </div>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="booking-notes" className="text-[10px] uppercase tracking-wider text-[#70747A] font-medium block mb-1">
                          Demandes particulières & régime alimentaire
                        </label>
                        <textarea
                          id="booking-notes"
                          rows={2}
                          placeholder="Allergies, fleurs de bienvenue, lit bébé, etc."
                          value={booking.specialRequests}
                          onChange={(e) => setBooking({ ...booking, specialRequests: e.target.value })}
                          className="w-full p-2.5 bg-white border border-[#E7DFD5] rounded-lg text-xs"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 4: Récapitulatif Complet Transparent */}
                {currentStep === 4 && (
                  <motion.div
                    key="step-4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="border-b border-[#E7DFD5] pb-4">
                      <h3 className="font-serif text-2xl text-[#181B1E]">
                        Récapitulatif de votre réservation
                      </h3>
                      <p className="text-xs text-[#70747A] mt-1">
                        Veuillez vérifier les détails avant de confirmer votre demande de séjour
                      </p>
                    </div>

                    {/* Room Card in Recap */}
                    <div className="p-5 rounded-xl bg-white border border-[#E7DFD5] flex flex-col sm:flex-row gap-4 items-center">
                      <img
                        src={selectedRoom.images[0]}
                        alt={selectedRoom.name}
                        className="w-full sm:w-36 h-28 object-cover rounded-lg"
                      />
                      <div className="flex-1 space-y-1 text-left w-full">
                        <span className="text-[10px] uppercase tracking-widest text-[#C5A880] font-semibold">
                          {selectedRoom.category} • {selectedRoom.surface} m²
                        </span>
                        <h4 className="font-serif text-xl font-medium text-[#181B1E]">
                          {selectedRoom.name}
                        </h4>
                        <p className="text-xs text-[#70747A]">{selectedRoom.view}</p>
                        <div className="text-xs text-[#55585D] pt-1">
                          {booking.adults} adulte{booking.adults > 1 ? 's' : ''}
                          {booking.children > 0 ? ` • ${booking.children} enfant(s)` : ''} • {booking.roomsCount} chambre(s)
                        </div>
                      </div>
                    </div>

                    {/* Breakdown Table */}
                    <div className="p-5 rounded-xl bg-white border border-[#E7DFD5] space-y-3">
                      <div className="flex justify-between text-xs py-1 border-b border-[#F5F1EB]">
                        <span className="text-[#70747A]">Dates de séjour</span>
                        <span className="font-medium text-[#181B1E]">
                          Du {booking.checkIn} au {booking.checkOut} ({nights} nuits)
                        </span>
                      </div>

                      <div className="flex justify-between text-xs py-1 border-b border-[#F5F1EB]">
                        <span className="text-[#70747A]">Voyageur principal</span>
                        <span className="font-medium text-[#181B1E]">
                          {booking.civility} {booking.firstName || 'Voyageur'} {booking.lastName || 'Invité'}
                        </span>
                      </div>

                      <div className="flex justify-between text-xs py-1 border-b border-[#F5F1EB]">
                        <span className="text-[#70747A]">Tarif par nuitée</span>
                        <span className="font-medium text-[#181B1E]">
                          {selectedRoom.priceFcfa.toLocaleString('fr-FR')} FCFA
                        </span>
                      </div>

                      <div className="flex justify-between text-xs py-1 border-b border-[#F5F1EB]">
                        <span className="text-[#70747A]">Hébergement ({nights} nuits x {booking.roomsCount} ch.)</span>
                        <span className="font-medium text-[#181B1E]">
                          {roomTotalFcfa.toLocaleString('fr-FR')} FCFA
                        </span>
                      </div>

                      {booking.airportTransfer && (
                        <div className="flex justify-between text-xs py-1 border-b border-[#F5F1EB]">
                          <span className="text-[#70747A]">Navette aéroport VIP privée</span>
                          <span className="font-medium text-[#181B1E]">
                            {transferPriceFcfa.toLocaleString('fr-FR')} FCFA
                          </span>
                        </div>
                      )}

                      <div className="flex justify-between text-xs py-1 border-b border-[#F5F1EB]">
                        <span className="text-[#70747A]">Taxes de séjour & tourisme (5%)</span>
                        <span className="font-medium text-[#181B1E]">
                          {taxesFcfa.toLocaleString('fr-FR')} FCFA
                        </span>
                      </div>

                      {/* Total */}
                      <div className="flex justify-between items-baseline pt-2">
                        <div>
                          <span className="text-xs uppercase tracking-widest text-[#70747A] font-semibold block">
                            Montant Total Garanti
                          </span>
                          <span className="text-[10px] text-[#70747A]">
                            Paiement à l'arrivée • Sans prépaiement obligatoire
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="font-serif text-2xl sm:text-3xl font-bold text-[#181B1E]">
                            {totalFcfa.toLocaleString('fr-FR')} FCFA
                          </span>
                          <div className="text-xs text-[#70747A] font-medium">
                            (~{totalEur.toLocaleString('fr-FR')} EUR)
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Simulation Notice */}
                    <div className="p-4 rounded-xl bg-[#FAF5EE] border border-[#E7DFD5] text-xs text-[#70747A] flex items-center space-x-2">
                      <ShieldCheck className="w-5 h-5 text-[#C5A880] shrink-0" />
                      <span>
                        <strong>Prototype de démonstration :</strong> La confirmation génère une réservation
                        simulée avec code de référence officiel pour tester le flux complet.
                      </span>
                    </div>
                  </motion.div>
                )}

                {/* STEP 5: Confirmation Royale */}
                {currentStep === 5 && confirmedBooking && (
                  <motion.div
                    key="step-5"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-6 text-center py-4"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 350, damping: 25, delay: 0.1 }}
                      className="w-16 h-16 rounded-full bg-[#FAF5EE] border-2 border-[#C5A880] text-[#C5A880] mx-auto flex items-center justify-center shadow-lg"
                    >
                      <Check className="w-8 h-8 stroke-[2.5]" />
                    </motion.div>

                    <div>
                      <span className="text-[11px] uppercase tracking-[0.3em] text-[#C5A880] font-semibold block mb-1">
                        Bienvenue à Maison Éléa
                      </span>
                      <h3 className="font-serif text-3xl sm:text-4xl text-[#181B1E] font-normal">
                        Réservation Enregistrée avec Succès
                      </h3>
                      <p className="text-xs sm:text-sm text-[#55585D] mt-2 max-w-lg mx-auto font-light">
                        Un email de confirmation personnalisé a été transmis à{' '}
                        <strong className="text-[#181B1E]">{confirmedBooking.email || 'votre adresse'}</strong>.
                        Notre conciergerie prendra contact 48h avant votre arrivée.
                      </p>
                    </div>

                    {/* Booking Reference Card */}
                    <div className="p-6 bg-white rounded-2xl border border-[#E7DFD5] shadow-sm max-w-lg mx-auto text-left space-y-4">
                      <div className="flex justify-between items-center border-b border-[#F5F1EB] pb-3">
                        <div>
                          <span className="text-[10px] uppercase tracking-widest text-[#70747A]">
                            Code de Réservation
                          </span>
                          <div className="font-mono text-lg font-bold text-[#C5A880]">
                            #{confirmedBooking.reference}
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-[#70747A] block">Date d'émission</span>
                          <span className="text-xs font-mono">{confirmedBooking.createdAt}</span>
                        </div>
                      </div>

                      <div className="space-y-2 text-xs text-[#33363A]">
                        <div className="flex justify-between">
                          <span className="text-[#70747A]">Hôte :</span>
                          <span className="font-medium">
                            {confirmedBooking.civility} {confirmedBooking.firstName} {confirmedBooking.lastName}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#70747A]">Chambre :</span>
                          <span className="font-medium">{selectedRoom.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#70747A]">Dates :</span>
                          <span className="font-medium">
                            {confirmedBooking.checkIn} au {confirmedBooking.checkOut} ({confirmedBooking.nights} nuits)
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#70747A]">Voyageurs :</span>
                          <span className="font-medium">
                            {confirmedBooking.adults} adultes • {confirmedBooking.roomsCount} chambre(s)
                          </span>
                        </div>
                        <div className="flex justify-between pt-2 border-t border-[#F5F1EB]">
                          <span className="font-semibold text-[#181B1E]">Total à régler à l'arrivée :</span>
                          <span className="font-serif font-bold text-[#181B1E] text-base">
                            {confirmedBooking.totalFcfa.toLocaleString('fr-FR')} FCFA (~{confirmedBooking.totalEur} €)
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      <button
                        onClick={() => window.print()}
                        className="px-5 py-2.5 border border-[#E7DFD5] hover:border-[#181B1E] text-xs uppercase tracking-wider text-[#181B1E] rounded-lg transition-colors flex items-center space-x-2 cursor-pointer bg-white"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>Imprimer le récapitulatif</span>
                      </button>

                      <button
                        onClick={resetFlow}
                        className="px-5 py-2.5 bg-[#181B1E] hover:bg-[#C5A880] text-white hover:text-[#181B1E] text-xs uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                      >
                        Nouvelle simulation
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer Navigation Controls (Steps 1 to 4) */}
            {currentStep < 5 && (
              <div className="px-6 py-4 bg-white border-t border-[#E7DFD5] flex items-center justify-between sticky bottom-0 z-20">
                {currentStep > 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="px-4 py-2.5 text-xs uppercase tracking-wider text-[#70747A] hover:text-[#181B1E] flex items-center space-x-1.5 cursor-pointer font-medium"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Précédent</span>
                  </button>
                ) : (
                  <div />
                )}

                {currentStep < 4 ? (
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setCurrentStep(currentStep + 1)}
                    className="px-7 py-3 bg-[#181B1E] hover:bg-[#C5A880] text-white hover:text-[#181B1E] text-xs uppercase tracking-[0.2em] font-medium rounded-xl transition-all duration-300 flex items-center space-x-2 shadow cursor-pointer"
                  >
                    <span>Continuer</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </motion.button>
                ) : (
                  <motion.button
                    type="button"
                    id="booking-confirm-final-btn"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleConfirmReservation}
                    className="px-8 py-3.5 bg-[#C5A880] hover:bg-[#D4AF37] text-[#121416] text-xs uppercase tracking-[0.22em] font-bold rounded-xl transition-all duration-300 flex items-center space-x-2 shadow-lg cursor-pointer"
                  >
                    <span>Confirmer la réservation</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
