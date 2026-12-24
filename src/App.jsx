/* MOON: Perfil premium integrado sobre App-MOON-Feed-social-completo.jsx. */
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Circle, CircleMarker, MapContainer, TileLayer, useMap, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function MoonSkeleton({ rows = 3, compact = false }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: compact ? "8px" : "12px", padding: compact ? "8px 0" : "20px 0" }}>
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} style={{ display: "flex", alignItems: "center", gap: "10px", padding: compact ? "0" : "6px 0" }}>
          <div style={{ width: compact ? "28px" : "46px", height: compact ? "28px" : "46px", borderRadius: "50%", background: "linear-gradient(90deg, #151515 25%, #222 50%, #151515 75%)", backgroundSize: "200% 100%", animation: "moonSkeleton 1.4s ease-in-out infinite", flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <div style={{ width: index % 2 === 0 ? "48%" : "38%", height: "8px", borderRadius: "2px", marginBottom: "7px", background: "linear-gradient(90deg, #151515 25%, #222 50%, #151515 75%)", backgroundSize: "200% 100%", animation: "moonSkeleton 1.4s ease-in-out infinite" }} />
            <div style={{ width: index % 2 === 0 ? "72%" : "58%", height: "6px", borderRadius: "2px", background: "linear-gradient(90deg, #151515 25%, #222 50%, #151515 75%)", backgroundSize: "200% 100%", animation: "moonSkeleton 1.4s ease-in-out infinite" }} />
          </div>
        </div>
      ))}
      <style>{`@keyframes moonSkeleton { 0% { background-position: 100% 0; } 100% { background-position: -100% 0; } }`}</style>
    </div>
  );
}

function MapClickHandler({ onSelect }) {
  useMapEvents({
    click(event) {
      onSelect({
        latitude: event.latlng.lat,
        longitude: event.latlng.lng,
      });
    },
  });

  return null;
}

function MapCenterController({ center, zoom }) {
  const map = useMap();

  useEffect(() => {
    if (!center || center.length !== 2) return;
    map.flyTo(center, zoom, { duration: 0.7 });
  }, [center, zoom, map]);

  return null;
}

import { FaceLandmarker, FilesetResolver } from "@mediapipe/tasks-vision";
import { supabase } from "./supabase";
import "./App.css";


function App() {
  const [screen, setScreen] = useState("landing");
  const [signupAccountType, setSignupAccountType] = useState("personal");
  const [organizerProfile, setOrganizerProfile] = useState(null);
  const [organizerSetupForm, setOrganizerSetupForm] = useState({ display_name: "", organization_type: "promoter", description: "", city: "" });
  const [organizerActionLoading, setOrganizerActionLoading] = useState(false);
  const [organizerActionStatus, setOrganizerActionStatus] = useState("");
  const [mapRadius, setMapRadius] = useState(50);
  const [selectedMapPoint, setSelectedMapPoint] = useState(null);
  const [mapCenterRequest, setMapCenterRequest] = useState(null);
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [showSplash, setShowSplash] = useState(true);
  const [splashFading, setSplashFading] = useState(false);
  const [ageVerified, setAgeVerified] = useState(false);
  const [message, setMessage] = useState("");
  const [pwaInstallAvailable, setPwaInstallAvailable] = useState(false);
  const [pwaIosInstallAvailable, setPwaIosInstallAvailable] = useState(false);
  const deferredInstallPromptRef = useRef(null);
  const [showIosInstallGuide, setShowIosInstallGuide] = useState(false);

  const [toast, setToast] = useState(null);
  const [ratingPromptOpen, setRatingPromptOpen] = useState(false);
  const [ratingStars, setRatingStars] = useState(0);
  const [ratingFeedback, setRatingFeedback] = useState("");
  const [ratingSubmitting, setRatingSubmitting] = useState(false);
  const [adminRatings, setAdminRatings] = useState([]);
  const [adminRatingsLoading, setAdminRatingsLoading] = useState(false);
  const [notificationSoundEnabled, setNotificationSoundEnabled] = useState(true);
  const [siteNotificationsEnabled, setSiteNotificationsEnabled] = useState(false);
  const [installGuidePlatform, setInstallGuidePlatform] = useState(null);
  const [chatMessageReactions, setChatMessageReactions] = useState([]);
  const chatMessageClickTimerRef = useRef(null);
  const [notificationCount, setNotificationCount] = useState({
    like: 0,
    message: 0,
    match: 0,
    boost: 0,
  });
  const [notifications, setNotifications] = useState([]);
  const [notificationFilter, setNotificationFilter] = useState("all");
  const toastTimeoutRef = useRef(null);
  const processedNotificationIdsRef = useRef(new Set());

  const [form, setForm] = useState({
    name: "",
    birthDate: "",
    email: "",
    password: "",
    instagram_username: "",
    terms: false,
  });

  const verificationVideoRef = useRef(null);
  const verificationStreamRef = useRef(null);
  const [verificationCameraLoading, setVerificationCameraLoading] = useState(false);
  const [verificationFaceDetected, setVerificationFaceDetected] = useState(false);
  const [verificationLivenessPassed, setVerificationLivenessPassed] = useState(false);
  const verificationFaceDetectorRef = useRef(null);
  const verificationDetectionFrameRef = useRef(null);
  const verificationLastDetectionTimeRef = useRef(0);
  const verificationBlinkStateRef = useRef("open");
  const verificationBlinkDetectedRef = useRef(false);

  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });

  const [profileDisplayName, setProfileDisplayName] = useState("");
  const [profileBirthDate, setProfileBirthDate] = useState("");
  const [profileNameChangedAt, setProfileNameChangedAt] = useState(null);
  const [profileOriginalName, setProfileOriginalName] = useState("");
  const [profileEditMode, setProfileEditMode] = useState(false);
  const [profileOnboarding, setProfileOnboarding] = useState(false);
  const [showAccountWelcomePanel, setShowAccountWelcomePanel] = useState(false);

  const [profileForm, setProfileForm] = useState({
    city: "",
    bio: "",
    gender: "",
    sexuality: "",
    position: "",
    availability: "",
    profession: "",
    education: "",
    intention: [],
    habits: [],
    hobbies: [],
    personality: [],
    relationship: [],
    interests: [],
    languages: [],
    instagram_username: "",
  });

  const [photos, setPhotos] = useState([]);
  const [photoFile, setPhotoFile] = useState(null);
  const [photoLoading, setPhotoLoading] = useState(false);

  const [locationLoading, setLocationLoading] = useState(false);
  const [locationSaved, setLocationSaved] = useState(false);
  const [signupLocation, setSignupLocation] = useState(null);

  const [userLocation, setUserLocation] = useState({
    latitude: null,
    longitude: null,
  });

  const [nearbyProfiles, setNearbyProfiles] = useState([]);
  const [mapProfiles, setMapProfiles] = useState([]);
  const [mapProfilesLoading, setMapProfilesLoading] = useState(false);
  const [selectedMapProfile, setSelectedMapProfile] = useState(null);
  const [selectedMapProfileLoading, setSelectedMapProfileLoading] = useState(false);
  const [showMapProfilesPanel, setShowMapProfilesPanel] = useState(false);
  const [showMapFilters, setShowMapFilters] = useState(false);
  const [activeAdvertisements, setActiveAdvertisements] = useState([]);
  const [discoveryLoading, setDiscoveryLoading] = useState(false);
  const [discoveryPhotoIndexes, setDiscoveryPhotoIndexes] = useState({});
  const [expandedDiscoveryProfiles, setExpandedDiscoveryProfiles] = useState([]);
  const [likedDiscoveryProfileIds, setLikedDiscoveryProfileIds] = useState([]);
  const [showAgeFilter, setShowAgeFilter] = useState(false);
  const [showIdentityFilter, setShowIdentityFilter] = useState(false);
  const [showSexualityFilter, setShowSexualityFilter] = useState(false);
  const [minAge, setMinAge] = useState(18);
  const [maxAge, setMaxAge] = useState(65);
  const [identityFilter, setIdentityFilter] = useState([]);
  const [sexualityFilter, setSexualityFilter] = useState([]);
  const [positionFilter, setPositionFilter] = useState([]);
  const [showPositionFilter, setShowPositionFilter] = useState(false);
  const [availabilityFilter, setAvailabilityFilter] = useState([]);
  const [showAvailabilityFilter, setShowAvailabilityFilter] = useState(false);
  const [filterDraftMinAge, setFilterDraftMinAge] = useState(18);
  const [filterDraftMaxAge, setFilterDraftMaxAge] = useState(65);
  const [filterDraftIdentity, setFilterDraftIdentity] = useState([]);
  const [filterDraftSexuality, setFilterDraftSexuality] = useState([]);
  const [filterDraftPosition, setFilterDraftPosition] = useState([]);
  const [filterDraftAvailability, setFilterDraftAvailability] = useState([]);
  const [intentionFilter, setIntentionFilter] = useState([]);
  const [filterDraftIntention, setFilterDraftIntention] = useState([]);
  const [filterDraftHabits, setFilterDraftHabits] = useState([]);
  const [filterDraftHobbies, setFilterDraftHobbies] = useState([]);
  const [filterDraftPersonality, setFilterDraftPersonality] = useState([]);
  const [filterDraftRelationship, setFilterDraftRelationship] = useState([]);
  const [filterDraftInterests, setFilterDraftInterests] = useState([]);
  const [filterDraftLanguages, setFilterDraftLanguages] = useState([]);

  const [chatTarget, setChatTarget] = useState(null);
  const [chatConversation, setChatConversation] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatUnreadDividerMessageId, setChatUnreadDividerMessageId] = useState(null);
  const [chatText, setChatText] = useState("");
  const chatTextSendLockRef = useRef(false);
  const [chatTextSending, setChatTextSending] = useState(false);
  const [chatSourceStoryId, setChatSourceStoryId] = useState(null);
  const [moonStoryLikedIds, setMoonStoryLikedIds] = useState([]);
  const [moonStoryLikeBusy, setMoonStoryLikeBusy] = useState(false);
  const [chatReplyToMessage, setChatReplyToMessage] = useState(null);
  const [chatTyping, setChatTyping] = useState(false);
  const chatTypingTimeoutRef = useRef(null);
  const chatChannelReadyRef = useRef(false);
  const chatRealtimeChannelRef = useRef(null);
  const chatMessagesContainerRef = useRef(null);
  const chatMessagesBottomRef = useRef(null);
  const chatMediaInputRef = useRef(null);
  const chatGalleryInputRef = useRef(null);
  const chatVideoInputRef = useRef(null);
  const [chatMediaLoading, setChatMediaLoading] = useState(false);
  const [chatMediaMode, setChatMediaMode] = useState(null);
  const [chatMediaIntimate, setChatMediaIntimate] = useState(false);
  const [dismissedIntimateMessageIds, setDismissedIntimateMessageIds] = useState([]);
  const [showChatAttachMenu, setShowChatAttachMenu] = useState(false);
  const [chatLoading, setChatLoading] = useState(false);
  const [chatBlocked, setChatBlocked] = useState(false);
  const [chatIcebreaker, setChatIcebreaker] = useState(null);
  const [chatConnection, setChatConnection] = useState(null);
  const [chatFollowUpSuggestion, setChatFollowUpSuggestion] = useState(null);
  const [chatDeepSuggestion, setChatDeepSuggestion] = useState(null);
  const [offensiveWarning, setOffensiveWarning] = useState(false);
  const [offensivePendingContent, setOffensivePendingContent] = useState("");
  const [threatWarning, setThreatWarning] = useState(false);
  const [threatPendingContent, setThreatPendingContent] = useState("");
  const [dismissedThreatMessageIds, setDismissedThreatMessageIds] = useState([]);
  const [dismissedOffensiveMessageIds, setDismissedOffensiveMessageIds] = useState([]);
  const [dismissedInsistenceWarningMessageIds, setDismissedInsistenceWarningMessageIds] = useState([]);
  const [chatPhotoConfirmationEnabled, setChatPhotoConfirmationEnabled] = useState(false);
  const [intimateContentPreference, setIntimateContentPreference] = useState("confirm");
  const [chatRevealedPhotoIds, setChatRevealedPhotoIds] = useState([]);
  const [currentUserId, setCurrentUserId] = useState(null);

  useEffect(() => {
    if (!currentUserId) return;

    const excludedScreens = new Set(["home", "login", "signup", "ageGate", "chat", "settings", "profileEdit", "checkout"]);
    if (excludedScreens.has(screen) || ratingPromptOpen) return;

    let cancelled = false;
    let promptTimer = null;

    const checkRatingEligibility = async () => {
      try {
        const { data: existingRating, error: ratingLookupError } = await supabase
          .from("moon_app_ratings")
          .select("id")
          .eq("user_id", currentUserId)
          .maybeSingle();

        if (cancelled) return;
        if (!ratingLookupError && existingRating) return;

        const now = new Date();
        const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
        const activityKey = `moon-rating-active-days-${currentUserId}`;
        const firstSeenKey = `moon-rating-first-seen-${currentUserId}`;
        const dismissedKey = `moon-rating-dismissed-at-${currentUserId}`;
        const shownTodayKey = `moon-rating-shown-day-${currentUserId}`;
        const firstSeen = Number(window.localStorage.getItem(firstSeenKey) || 0);
        if (!firstSeen) window.localStorage.setItem(firstSeenKey, String(now.getTime()));

        let activeDays = [];
        try { activeDays = JSON.parse(window.localStorage.getItem(activityKey) || "[]"); } catch { activeDays = []; }
        if (!Array.isArray(activeDays)) activeDays = [];
        if (!activeDays.includes(today)) activeDays.push(today);
        activeDays = activeDays.slice(-30);
        window.localStorage.setItem(activityKey, JSON.stringify(activeDays));

        const startTime = firstSeen || now.getTime();
        const thirdDayReached = now.getTime() - startTime >= 2 * 24 * 60 * 60 * 1000;
        if (!thirdDayReached || activeDays.length < 2) return;

        const dismissedAt = Number(window.localStorage.getItem(dismissedKey) || 0);
        if (dismissedAt && now.getTime() - dismissedAt < 7 * 24 * 60 * 60 * 1000) return;
        if (window.localStorage.getItem(shownTodayKey) === today) return;

        // Surpresa, mas sem interromper imediatamente: espera entre 20 e 90 segundos.
        const delay = 20000 + Math.floor(Math.random() * 70000);
        promptTimer = window.setTimeout(() => {
          if (cancelled) return;
          window.localStorage.setItem(shownTodayKey, today);
          setRatingStars(0);
          setRatingPromptOpen(true);
        }, delay);
      } catch (error) {
        console.warn("NÃO FOI POSSÍVEL VERIFICAR A ELEGIBILIDADE DA AVALIAÇÃO:", error);
      }
    };

    checkRatingEligibility();
    return () => {
      cancelled = true;
      if (promptTimer) window.clearTimeout(promptTimer);
    };
  }, [currentUserId, screen, ratingPromptOpen]);

  async function dismissRatingPrompt() {
    if (currentUserId) {
      try {
        window.localStorage.setItem(`moon-rating-dismissed-at-${currentUserId}`, String(Date.now()));
      } catch (error) {
        console.warn("NÃO FOI POSSÍVEL SALVAR A PREFERÊNCIA DA AVALIAÇÃO:", error);
      }
    }
    setRatingPromptOpen(false);
    setRatingStars(0);
    setRatingFeedback("");
  }

  async function loadAdminRatings() {
    if (!isAdmin) return;
    setAdminRatingsLoading(true);
    try {
      const { data, error } = await supabase
        .from("moon_app_ratings")
        .select("id, user_id, rating, feedback, created_at")
        .order("created_at", { ascending: false });
      if (error) throw error;
      setAdminRatings(data || []);
    } catch (error) {
      console.error("ERRO AO CARREGAR AVALIAÇÕES:", error);
      showToast({ title: "ERRO AO CARREGAR AVALIAÇÕES", body: "Confira a tabela e as permissões no Supabase." });
    } finally { setAdminRatingsLoading(false); }
  }

  async function submitMoonRating() {
    if (!currentUserId || ratingStars < 1 || ratingStars > 5 || ratingSubmitting) return;
    setRatingSubmitting(true);
    try {
      const { error } = await supabase.from("moon_app_ratings").insert({
        user_id: currentUserId,
        rating: ratingStars,
        feedback: ratingStars <= 3 ? ratingFeedback.trim() || null : null,
      });
      if (error) throw error;
      setRatingPromptOpen(false);
      setRatingStars(0);
      setRatingFeedback("");
      try { window.localStorage.setItem(`moon-rating-submitted-${currentUserId}`, "true"); } catch {}
      showToast({ title: "AVALIAÇÃO ENVIADA", body: "Obrigado por ajudar a MOON a evoluir. 🌙" });
    } catch (error) {
      console.error("ERRO AO SALVAR A AVALIAÇÃO DA MOON:", error);
      showToast({ title: "NÃO FOI POSSÍVEL ENVIAR", body: "Tente novamente em instantes." });
    } finally {
      setRatingSubmitting(false);
    }
  }
  const [statusClock, setStatusClock] = useState(Date.now());
  const [captureShieldActive, setCaptureShieldActive] = useState(false);
  const screenshotNoticeCooldownRef = useRef(0);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (isAdmin) loadAdminRatings();
  }, [isAdmin]);

  const [abusiveRestrictionUntil, setAbusiveRestrictionUntil] = useState(null);
  const [abusiveRestrictionLoading, setAbusiveRestrictionLoading] = useState(false);
  useEffect(() => {
    if (!currentUserId) return;

    try {
      const savedSiteNotifications = window.localStorage.getItem(`moon-site-notifications-${currentUserId}`);
      setSiteNotificationsEnabled(savedSiteNotifications === "true");
      const lastVisitKey = `moon-last-visit-${currentUserId}`;
      const previousVisit = Number(window.localStorage.getItem(lastVisitKey) || 0);
      const now = Date.now();
      if (savedSiteNotifications === "true" && previousVisit && now - previousVisit >= 3 * 24 * 60 * 60 * 1000 && "Notification" in window && Notification.permission === "granted") {
        new Notification("A MOON sentiu sua falta 🌙", { body: "Tem gente nova esperando para você descobrir. Entre e veja quem chegou.", icon: "/apple-touch-icon.png", tag: "moon-comeback" });
      }
      window.localStorage.setItem(lastVisitKey, String(now));
    } catch (error) {
      console.warn("NÃO FOI POSSÍVEL CARREGAR A PREFERÊNCIA DE NOTIFICAÇÕES:", error);
    }

    try {
      const savedPreference = window.localStorage.getItem(`moon-chat-photo-confirmation-${currentUserId}`);
      setChatPhotoConfirmationEnabled(savedPreference === "true");
    } catch (error) {
      console.error("ERRO AO CARREGAR PROTEÇÃO DE FOTOS:", error);
    }
  }, [currentUserId]);

  const [adminLoading, setAdminLoading] = useState(false);
  const [adminStats, setAdminStats] = useState(null);
  const [adminReports, setAdminReports] = useState([]);
  const [adminReportsLoading, setAdminReportsLoading] = useState(false);
  const [adminSupportTickets, setAdminSupportTickets] = useState([]);
  const [adminSupportLoading, setAdminSupportLoading] = useState(false);
  const [adminSupportSelected, setAdminSupportSelected] = useState(null);
  const [adminSupportResponse, setAdminSupportResponse] = useState("");
  const [adminSupportActionLoading, setAdminSupportActionLoading] = useState(false);
  const [adminEvents, setAdminEvents] = useState([]);
  const [eventsIntroActive, setEventsIntroActive] = useState(false);
  const [eventsTab, setEventsTab] = useState("eventos");
  const [adminEventsLoading, setAdminEventsLoading] = useState(false);
  const [adminEventSaving, setAdminEventSaving] = useState(false);
  const [adminEventImageFile, setAdminEventImageFile] = useState(null);
  const [adminEventOrders, setAdminEventOrders] = useState([]);
  const [adminEventActionLoading, setAdminEventActionLoading] = useState(false);
  const [adminEventRejectReason, setAdminEventRejectReason] = useState("");
  const [expandedEventDescriptions, setExpandedEventDescriptions] = useState([]);
  const [eventSearchDraft, setEventSearchDraft] = useState("");
  const [eventCityDraft, setEventCityDraft] = useState("");
  const [eventDateDraft, setEventDateDraft] = useState("all");
  const [eventSearchTerm, setEventSearchTerm] = useState("");
  const [eventCityFilter, setEventCityFilter] = useState("");
  const [eventDateFilter, setEventDateFilter] = useState("all");

  // MOON EVENTOS - publicação comercial
  const [eventPlans, setEventPlans] = useState([]);
  const [eventPublishOpen, setEventPublishOpen] = useState(false);
  const [eventPublishPlan, setEventPublishPlan] = useState(null);
  const [eventPublishLoading, setEventPublishLoading] = useState(false);
  const [eventPublishImageFile, setEventPublishImageFile] = useState(null);
  const [eventPublishForm, setEventPublishForm] = useState({
    title: "",
    description: "",
    location: "",
    starts_at: "",
    ends_at: "",
    destination_url: "",
  });
  const [eventPublishStatus, setEventPublishStatus] = useState("");
  const [eventProLoading, setEventProLoading] = useState(false);
  const [eventPaymentOrderId, setEventPaymentOrderId] = useState(null);
  const [eventPaymentReturned, setEventPaymentReturned] = useState(false);

  const [adminEventForm, setAdminEventForm] = useState({
    title: "",
    description: "",
    location: "",
    starts_at: "",
    ends_at: "",
    destination_url: "",
    is_active: true,
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const eventPayment = params.get("event_payment");
    const eventOrderId = params.get("event_order_id");

    if (eventPayment || eventOrderId) {
      const savedOrderId = eventOrderId || window.localStorage.getItem("moon_event_pending_order_id");

      setScreen("eventPublish");
      setEventPublishOpen(true);
      setEventPaymentReturned(true);
      setEventPaymentOrderId(savedOrderId || null);

      if (eventPayment === "success") {
        setEventPublishStatus("Pagamento recebido. Agora envie os dados do seu evento para análise da equipe MOON.");
      } else if (eventPayment === "pending") {
        setEventPublishStatus("Pagamento em processamento. Você já pode enviar os dados do evento. A equipe MOON fará a conferência antes da publicação.");
      } else if (eventPayment === "failure") {
        setEventPublishStatus("O pagamento não foi concluído. Escolha novamente uma opção para tentar.");
        setEventPaymentReturned(false);
      } else if (savedOrderId) {
        setEventPublishStatus("Compra localizada. Agora envie os dados do seu evento para análise.");
      }

      try {
        if (savedOrderId) {
          window.localStorage.setItem("moon_event_pending_order_id", savedOrderId);
        }
      } catch {}

      window.history.replaceState({}, document.title, window.location.pathname);
      loadEventPlans();
    }
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const boostPayment = params.get("boost_payment");
    const boostOrderId = params.get("boost_order_id");

    if (!boostPayment && !boostOrderId) return;

    const savedOrderId =
      boostOrderId || window.localStorage.getItem("moon_boost_pending_order_id");

    window.history.replaceState({}, document.title, window.location.pathname);

    try {
      if (savedOrderId) {
        window.localStorage.removeItem("moon_boost_pending_order_id");
      }
    } catch {}

    if (boostPayment === "failure") {
      showToast({
        title: "PAGAMENTO NÃO CONCLUÍDO",
        body: "O pagamento do Boost não foi concluído. Você pode tentar novamente quando quiser.",
      });
      return;
    }

    if (boostPayment === "pending") {
      showToast({
        title: "PAGAMENTO EM ANÁLISE",
        body: "Recebemos seu pagamento. Nossa equipe irá conferir e liberar seu Boost em até 30 minutos.",
      });
    } else if (boostPayment === "success") {
      showToast({
        title: "PAGAMENTO APROVADO",
        body: "Recebemos seu pagamento. Nossa equipe irá conferir e liberar seu Boost em até 30 minutos.",
      });
    } else {
      showToast({
        title: "PAGAMENTO ENVIADO",
        body: "Recebemos seu pagamento. Nossa equipe irá conferir e liberar seu Boost em até 30 minutos.",
      });
    }

    const redirectTimer = window.setTimeout(() => {
      setSelectedProfile(null);
      setScreen("inside");
      setMessage("");
    }, 3900);

    return () => window.clearTimeout(redirectTimer);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const profileViewPayment = params.get("profile_view_payment");
    const profileViewOrderId = params.get("profile_view_order_id");

    if (!profileViewPayment && !profileViewOrderId) return;

    const savedOrderId = profileViewOrderId || window.localStorage.getItem("moon_profile_view_pending_order_id");

    window.history.replaceState({}, document.title, window.location.pathname);

    try {
      if (savedOrderId) {
        window.localStorage.removeItem("moon_profile_view_pending_order_id");
      }
    } catch {}

    if (profileViewPayment === "failure") {
      showToast({
        title: "PAGAMENTO NÃO CONCLUÍDO",
        body: "O pagamento do Viu Você não foi concluído. Você pode tentar novamente quando quiser.",
      });
      return;
    }

    if (profileViewPayment === "pending") {
      showToast({
        title: "PAGAMENTO EM ANÁLISE",
        body: "Recebemos seu pagamento. Nossa equipe irá conferir e liberar o Viu Você em até 30 minutos.",
      });
    } else {
      showToast({
        title: "PAGAMENTO ENVIADO",
        body: "Recebemos seu pagamento. Nossa equipe irá conferir e liberar o Viu Você em até 30 minutos.",
      });
    }

    const refreshTimer = window.setTimeout(() => {
      loadProfileViewAccess();
    }, 2500);

    return () => window.clearTimeout(refreshTimer);
  }, []);

  const [userSupportTickets, setUserSupportTickets] = useState([]);
  const [userSupportLoading, setUserSupportLoading] = useState(false);
  const [adminActionReportId, setAdminActionReportId] = useState(null);
  const [adminAction, setAdminAction] = useState("");
  const [adminActionNote, setAdminActionNote] = useState("");
  const [adminActionLoading, setAdminActionLoading] = useState(false);
  const [adminBoosts, setAdminBoosts] = useState([]);
  const [adminBoostProfiles, setAdminBoostProfiles] = useState([]);
  const [adminBoostSearch, setAdminBoostSearch] = useState("");
  const [adminBoostSelectedProfile, setAdminBoostSelectedProfile] = useState(null);
  const [adminBoostDuration, setAdminBoostDuration] = useState("1");
  const [adminBoostLoading, setAdminBoostLoading] = useState(false);
  const [adminBoostSaving, setAdminBoostSaving] = useState(false);
  const [userBoosts, setUserBoosts] = useState([]);
  const [userBoostsLoading, setUserBoostsLoading] = useState(false);
  const [boostActivatingId, setBoostActivatingId] = useState(null);
  const [userActiveBoost, setUserActiveBoost] = useState(null);
  const [boostSecondsLeft, setBoostSecondsLeft] = useState(0);
  const [boostPurchaseLoading, setBoostPurchaseLoading] = useState(false);
  const [profileViewPurchaseLoading, setProfileViewPurchaseLoading] = useState(false);

  const [advertisements, setAdvertisements] = useState([]);
  const [advertisementsLoading, setAdvertisementsLoading] = useState(false);
  const [showAdvertisementForm, setShowAdvertisementForm] = useState(false);
  const [advertisementSaving, setAdvertisementSaving] = useState(false);
  const [advertisementImageFile, setAdvertisementImageFile] = useState(null);
  const [advertisementForm, setAdvertisementForm] = useState({
    company_name: "",
    title: "",
    description: "",
    destination_url: "",
    cta_text: "SAIBA MAIS",
    starts_at: "",
    ends_at: "",
    is_active: false,
    display_frequency: 8,
  });

  const [conversations, setConversations] = useState([]);
  const [conversationsLoading, setConversationsLoading] = useState(false);
  const [conversationFilter, setConversationFilter] = useState("all");
  const [pinnedConversationIds, setPinnedConversationIds] = useState([]);
  const [likedProfiles, setLikedProfiles] = useState([]);
  const [likesLoading, setLikesLoading] = useState(false);
  const [likesTab, setLikesTab] = useState("interesses");
  const [matchedProfiles, setMatchedProfiles] = useState([]);
  const [viewedProfiles, setViewedProfiles] = useState([]);
  const [profileViewAccess, setProfileViewAccess] = useState(null);
  const [profileViewAccessLoading, setProfileViewAccessLoading] = useState(false);
  const [adminViewAccessProfiles, setAdminViewAccessProfiles] = useState([]);
  const [adminViewAccessSearch, setAdminViewAccessSearch] = useState("");
  const [adminViewAccessSelectedProfile, setAdminViewAccessSelectedProfile] = useState(null);
  const [adminViewAccessDuration, setAdminViewAccessDuration] = useState("30");
  const [adminViewAccessLoading, setAdminViewAccessLoading] = useState(false);
  const [adminViewAccessSaving, setAdminViewAccessSaving] = useState(false);
  const [adminViewAccessRecords, setAdminViewAccessRecords] = useState([]);
  const [connectionsLoading, setConnectionsLoading] = useState(false);
  const [chatOrigin, setChatOrigin] = useState("inside");
  const [reportTarget, setReportTarget] = useState(null);
  const [showChatMenu, setShowChatMenu] = useState(false);
  const [privateVaultOpen, setPrivateVaultOpen] = useState(false);
  const [privateAlbums, setPrivateAlbums] = useState([]);
  const [privateAlbumLoading, setPrivateAlbumLoading] = useState(false);
  const [privateAlbumName, setPrivateAlbumName] = useState("");
  const [privateAlbumFiles, setPrivateAlbumFiles] = useState([]);
  const [privateAlbumEditing, setPrivateAlbumEditing] = useState(null);
  const [privateAlbumRemovedMedia, setPrivateAlbumRemovedMedia] = useState([]);
  const [privateAlbumSaving, setPrivateAlbumSaving] = useState(false);
  const [privateAlbumViewer, setPrivateAlbumViewer] = useState(null);
  const [privateAlbumViewerUrls, setPrivateAlbumViewerUrls] = useState([]);
  const [privateAlbumViewerLoading, setPrivateAlbumViewerLoading] = useState(false);
  const [privateAlbumMediaPreview, setPrivateAlbumMediaPreview] = useState(null);

  const [showSelectedProfileMenu, setShowSelectedProfileMenu] = useState(false);
  const [legalPage, setLegalPage] = useState(null);
  const [reportReason, setReportReason] = useState("");
  const [reportDescription, setReportDescription] = useState("");
  const [reportSubmitting, setReportSubmitting] = useState(false);
  const [contextualReportMessageId, setContextualReportMessageId] = useState(null);
  const [readReceiptsEnabled, setReadReceiptsEnabled] = useState(true);
  const [isProfileHidden, setIsProfileHidden] = useState(false);
  const [blockedUsers, setBlockedUsers] = useState([]);
  const [blockedUsersLoading, setBlockedUsersLoading] = useState(false);
  const [deleteAccountOpen, setDeleteAccountOpen] = useState(false);
  const [deleteAccountLoading, setDeleteAccountLoading] = useState(false);
  const [deleteAccountFeedback, setDeleteAccountFeedback] = useState("");
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);
  const [changePasswordLoading, setChangePasswordLoading] = useState(false);
  const [changePasswordFeedback, setChangePasswordFeedback] = useState("");
  const [forgotPasswordLoading, setForgotPasswordLoading] = useState(false);

  const [supportForm, setSupportForm] = useState({
    category: "question",
    subject: "",
    description: "",
  });
  const [supportSubmitting, setSupportSubmitting] = useState(false);
  const [resetPasswordLoading, setResetPasswordLoading] = useState(false);
  const [resetPasswordForm, setResetPasswordForm] = useState({
    newPassword: "",
    confirmPassword: "",
  });
  const [changePasswordForm, setChangePasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [selectedProfileFromMap, setSelectedProfileFromMap] = useState(false);
  const [selectedProfilePhotos, setSelectedProfilePhotos] = useState([]);
  const [selectedProfileLoading, setSelectedProfileLoading] = useState(false);
  const [matchTarget, setMatchTarget] = useState(null);

  // BLOCO 3: seguidores e seguindo, persistidos no Supabase.
  const [followCounts, setFollowCounts] = useState({});
  const [followStates, setFollowStates] = useState({});
  const [followsMeStates, setFollowsMeStates] = useState({});
  const [followActionLoading, setFollowActionLoading] = useState(false);
  const [followListOpen, setFollowListOpen] = useState(null);
  const [followListUsers, setFollowListUsers] = useState([]);
  const [followListLoading, setFollowListLoading] = useState(false);
  const [followListError, setFollowListError] = useState("");
  const [showFollowSuggestions, setShowFollowSuggestions] = useState(false);
  const [followSuggestionCycle, setFollowSuggestionCycle] = useState(0);
  const [followSuggestionProfileIds, setFollowSuggestionProfileIds] = useState([]);

  // BLOCO SOCIAL: abas Perto e Feed.
  const [discoveryTab, setDiscoveryTab] = useState("perto");
  const [moonFeedPosts, setMoonFeedPosts] = useState([]);
  const [moonFeedLoading, setMoonFeedLoading] = useState(false);
  const [moonFeedError, setMoonFeedError] = useState("");
  const [moonPostLikeLoading, setMoonPostLikeLoading] = useState({});
  const [moonPostCommentDrafts, setMoonPostCommentDrafts] = useState({});
  const [moonPostCommentLoading, setMoonPostCommentLoading] = useState({});
  const [moonPostCommentsOpen, setMoonPostCommentsOpen] = useState({});
  const [newMoonPost, setNewMoonPost] = useState("");
  const [newMoonPostImage, setNewMoonPostImage] = useState(null);
  const [newMoonPostImagePreview, setNewMoonPostImagePreview] = useState("");
  const [moonPostSubmitting, setMoonPostSubmitting] = useState(false);
  const [moonPostDeleting, setMoonPostDeleting] = useState({});
  const [ownProfilePosts, setOwnProfilePosts] = useState([]);
  const [ownProfilePostsLoading, setOwnProfilePostsLoading] = useState(false);
  const [ownProfilePostsError, setOwnProfilePostsError] = useState("");
  const [ownProfilePostSelected, setOwnProfilePostSelected] = useState(null);
  const [ownProfileCommentDeleting, setOwnProfileCommentDeleting] = useState({});
  const [ownProfileGridTab, setOwnProfileGridTab] = useState("posts");
  const [ownProfileAvatarExpanded, setOwnProfileAvatarExpanded] = useState(false);

  // BLOCO 5: Stories MOON de 24 horas e experiências de conexão.
  const [moonStories, setMoonStories] = useState([]);
  const [moonStoriesLoading, setMoonStoriesLoading] = useState(false);
  const [moonStoryComposerOpen, setMoonStoryComposerOpen] = useState(false);
  const [moonStoryFile, setMoonStoryFile] = useState(null);
  const [moonStoryCameraStream, setMoonStoryCameraStream] = useState(null);
  const [moonStoryCameraLoading, setMoonStoryCameraLoading] = useState(false);
  const [moonStoryCameraError, setMoonStoryCameraError] = useState('');
  const [moonStoryPreviewUrl, setMoonStoryPreviewUrl] = useState('');
  const [moonStoryCaption, setMoonStoryCaption] = useState('');
  const [moonStoryCaptionOpen, setMoonStoryCaptionOpen] = useState(false);
  const [moonStoryAudience, setMoonStoryAudience] = useState('all');
  const [moonStoryPrivateIds, setMoonStoryPrivateIds] = useState([]);
  const [moonStoryInteractionType, setMoonStoryInteractionType] = useState('none');
  const [moonStoryInteractionPrompt, setMoonStoryInteractionPrompt] = useState('');
  const [moonStoryInteractionOptions, setMoonStoryInteractionOptions] = useState(['', '']);
  const [moonStoryTrimStart, setMoonStoryTrimStart] = useState(0);
  const [moonStoryTrimEnd, setMoonStoryTrimEnd] = useState(15);
  const [moonStoryVideoDuration, setMoonStoryVideoDuration] = useState(15);
  const [moonStoryPublishing, setMoonStoryPublishing] = useState(false);
  const [moonStoryMusicOpen, setMoonStoryMusicOpen] = useState(false);
  const [moonStoryMusicQuery, setMoonStoryMusicQuery] = useState('');
  const [moonStoryMusicResults, setMoonStoryMusicResults] = useState([]);
  const [moonStoryMusicLoading, setMoonStoryMusicLoading] = useState(false);
  const [moonStorySelectedMusic, setMoonStorySelectedMusic] = useState(null);
  const [moonStoryMusicError, setMoonStoryMusicError] = useState('');
  const [moonStoryViewer, setMoonStoryViewer] = useState(null);
  const [moonStoryViewerPaused, setMoonStoryViewerPaused] = useState(false);
  const [moonStorySeenIds, setMoonStorySeenIds] = useState([]);
  const [moonStoryMenuOpen, setMoonStoryMenuOpen] = useState(false);
  const [moonStoryResponse, setMoonStoryResponse] = useState('');
  const [moonStoryChoice, setMoonStoryChoice] = useState('');
  const [moonStoryInteractionSending, setMoonStoryInteractionSending] = useState(false);
  const [moonStoryInteractionActive, setMoonStoryInteractionActive] = useState(false);
  const [moonStoryProgress, setMoonStoryProgress] = useState(0);
  const [moonStoryClock, setMoonStoryClock] = useState(Date.now());

  useEffect(() => {
    if (!moonStoryViewer) return;
    const timer = window.setInterval(() => setMoonStoryClock(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [moonStoryViewer?.id, moonStoryViewer?.created_at, moonStoryViewer?.expires_at]);

  function getMoonStoryExpiryLabel(story) {
    const expiryValue = story?.expires_at || (story?.created_at ? new Date(new Date(story.created_at).getTime() + 24 * 60 * 60 * 1000).toISOString() : null);
    if (!expiryValue) return 'Expira em até 24h';
    const remainingSeconds = Math.max(0, Math.floor((new Date(expiryValue).getTime() - moonStoryClock) / 1000));
    if (remainingSeconds <= 0) return 'Expirando agora';
    const hours = Math.floor(remainingSeconds / 3600);
    const minutes = Math.floor((remainingSeconds % 3600) / 60);
    const seconds = remainingSeconds % 60;
    if (hours >= 1) return `Expira em ${hours}h ${String(minutes).padStart(2, '0')}min`;
    if (minutes >= 1) return `Expira em ${minutes}min ${String(seconds).padStart(2, '0')}s`;
    return `Expira em ${seconds}s`;
  }
  const [moonStorySeekRevision, setMoonStorySeekRevision] = useState(0);
  const [moonStoryFeedback, setMoonStoryFeedback] = useState('');
  const [moonStoryExperiencePosition, setMoonStoryExperiencePosition] = useState({ x: 50, y: 50 });
  const [moonStoryExperienceDragging, setMoonStoryExperienceDragging] = useState(false);
  const [moonStoryConnections, setMoonStoryConnections] = useState([]);
  const moonStoryVideoRef = useRef(null);
  const moonStoryCameraVideoRef = useRef(null);
  const moonStoryRecorderRef = useRef(null);
  const moonStoryRecordingChunksRef = useRef([]);
  const moonStoryHoldTimerRef = useRef(null);
  const moonStoryRecordingLimitRef = useRef(null);
  const moonStoryRecordingStartedRef = useRef(0);
  const moonStoryRecordingActiveRef = useRef(false);
  const [moonStoryRecording, setMoonStoryRecording] = useState(false);
  const [moonStoryRecordingSeconds, setMoonStoryRecordingSeconds] = useState(0);

  const notificationAudioContextRef = useRef(null);

  function urlBase64ToUint8Array(base64String) {
    const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
    const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
    const rawData = window.atob(base64);
    return Uint8Array.from([...rawData].map((char) => char.charCodeAt(0)));
  }

  // Solicita ao servidor um push relacionado a um evento já salvo no Supabase.
  // O token da sessão é enviado automaticamente por supabase.functions.invoke.
  async function triggerMoonPush(eventType, eventId) {
    if (!eventType || !eventId) return;
    try {
      const { data, error } = await supabase.functions.invoke("send-push", {
        body: { event_type: eventType, event_id: eventId },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      return data;
    } catch (error) {
      // O evento principal já foi salvo. Uma falha de push não deve cancelar a ação.
      console.error("ERRO AO DISPARAR PUSH DA MOON:", eventType, error);
      return null;
    }
  }

  async function toggleSiteNotifications() {
    if (!currentUserId) {
      setMessage("Sua sessão não foi identificada. Saia da conta e entre novamente para ativar as notificações.");
      showToast({
        title: "SESSÃO NÃO IDENTIFICADA",
        body: "Entre novamente na MOON para ativar as notificações.",
      });
      return;
    }

    try {
      if (siteNotificationsEnabled) {
        setSiteNotificationsEnabled(false);
        window.localStorage.setItem(`moon-site-notifications-${currentUserId}`, "false");

        if ("serviceWorker" in navigator && "PushManager" in window) {
          const registration = await navigator.serviceWorker.getRegistration("/");
          const subscription = await registration?.pushManager.getSubscription();
          if (subscription) {
            await supabase
              .from("push_subscriptions")
              .delete()
              .eq("user_id", currentUserId)
              .eq("endpoint", subscription.endpoint);
            await subscription.unsubscribe();
          }
        }

        showToast({ title: "NOTIFICAÇÕES DESATIVADAS", body: "As notificações push foram desativadas neste dispositivo." });
        return;
      }

      if (!("Notification" in window) || !("serviceWorker" in navigator) || !("PushManager" in window)) {
        setMessage("Este navegador não oferece suporte a notificações push.");
        showToast({ title: "NOTIFICAÇÕES INDISPONÍVEIS", body: "Este navegador não oferece suporte a notificações push." });
        return;
      }

      const vapidPublicKey = import.meta.env.VITE_VAPID_PUBLIC_KEY;
      if (!vapidPublicKey) {
        setMessage("Configure VITE_VAPID_PUBLIC_KEY no arquivo .env do projeto e publique novamente.");
        showToast({ title: "CONFIGURAÇÃO NECESSÁRIA", body: "As notificações precisam ser configuradas no servidor antes de serem ativadas." });
        return;
      }

      const permission = Notification.permission === "granted"
        ? "granted"
        : await Notification.requestPermission();

      if (permission !== "granted") {
        setMessage("Permita as notificações nas configurações do navegador para ativá-las na MOON.");
        showToast({ title: "PERMISSÃO NÃO CONCEDIDA", body: "Você pode liberar as notificações nas configurações do navegador." });
        return;
      }

      const registration = await navigator.serviceWorker.ready;
      let subscription = await registration.pushManager.getSubscription();

      if (!subscription) {
        subscription = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
        });
      }

      const { error: saveError } = await supabase
        .from("push_subscriptions")
        .upsert({
          user_id: currentUserId,
          endpoint: subscription.endpoint,
          subscription: subscription.toJSON(),
          updated_at: new Date().toISOString(),
        }, { onConflict: "endpoint" });

      if (saveError) throw saveError;

      setSiteNotificationsEnabled(true);
      window.localStorage.setItem(`moon-site-notifications-${currentUserId}`, "true");
      registration.showNotification("Notificações da MOON ativadas 🌙", {
        body: "Este dispositivo está inscrito para receber notificações push.",
        icon: "/apple-touch-icon.png",
        tag: "moon-notifications-enabled",
      });
      showToast({ title: "NOTIFICAÇÕES ATIVADAS", body: "Este dispositivo foi inscrito para receber notificações push." });
    } catch (error) {
      console.error("ERRO AO ATIVAR NOTIFICAÇÕES PUSH:", error);
      setMessage(error?.message || "Não foi possível ativar as notificações push.");
      showToast({ title: "NÃO FOI POSSÍVEL ATIVAR", body: error?.message || "Tente novamente em instantes." });
    }
  }

  function sendBrowserNotification(title, body, tag) {
    if (!siteNotificationsEnabled || !("Notification" in window) || Notification.permission !== "granted" || document.visibilityState === "visible") return;
    try { new Notification(title, { body, icon: "/apple-touch-icon.png", tag }); } catch (error) { console.warn("NOTIFICAÇÃO DO NAVEGADOR INDISPONÍVEL:", error); }
  }

  function unlockNotificationAudio() {
    try {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContextClass) return;

      if (!notificationAudioContextRef.current) {
        notificationAudioContextRef.current = new AudioContextClass();
      }

      if (notificationAudioContextRef.current.state === "suspended") {
        notificationAudioContextRef.current.resume().catch(() => {});
      }
    } catch (error) {
      console.warn("NÃO FOI POSSÍVEL LIBERAR O ÁUDIO:", error);
    }
  }

  function playNotificationSound() {
  if (!notificationSoundEnabled) {
    return;
  }

    try {
      const audioContext = notificationAudioContextRef.current;

      if (!audioContext || audioContext.state !== "running") {
        return;
      }

      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(740, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(
        520,
        audioContext.currentTime + 0.12
      );

      gainNode.gain.setValueAtTime(0.0001, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(
        0.045,
        audioContext.currentTime + 0.01
      );
      gainNode.gain.exponentialRampToValueAtTime(
        0.0001,
        audioContext.currentTime + 0.14
      );

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.start();
      oscillator.stop(audioContext.currentTime + 0.15);

      oscillator.addEventListener("ended", () => {
        oscillator.disconnect();
        gainNode.disconnect();
      });
    } catch (error) {
      console.warn("NÃO FOI POSSÍVEL REPRODUZIR O SOM:", error);
    }
  }

  function showToast({ title = "", body = "", duration = 3800 }) {
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }

    setToast({
      id: Date.now(),
      title,
      body,
    });

    toastTimeoutRef.current = setTimeout(() => {
      setToast(null);
    }, duration);
  }

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const isStandalone =
      window.matchMedia?.("(display-mode: standalone)")?.matches ||
      window.navigator.standalone === true;

    const isIos = /iPad|iPhone|iPod/.test(window.navigator.userAgent) && !window.MSStream;

    if (!isStandalone && isIos) {
      setPwaIosInstallAvailable(true);
    }

    const ensureLink = (rel, href, extra = {}) => {
      let link = document.querySelector(`link[rel="${rel}"]`);
      if (!link) {
        link = document.createElement("link");
        link.rel = rel;
        document.head.appendChild(link);
      }
      link.href = href;
      Object.entries(extra).forEach(([key, value]) => {
        link.setAttribute(key, value);
      });
    };

    ensureLink("manifest", "/manifest.json");
    ensureLink("apple-touch-icon", "/apple-touch-icon.png");

    let themeMeta = document.querySelector('meta[name="theme-color"]');
    if (!themeMeta) {
      themeMeta = document.createElement("meta");
      themeMeta.name = "theme-color";
      document.head.appendChild(themeMeta);
    }
    themeMeta.content = "#000000";

    const handleBeforeInstallPrompt = (event) => {
      event.preventDefault();
      deferredInstallPromptRef.current = event;
      if (!isStandalone) {
        setPwaInstallAvailable(true);
      }
    };

    const handleAppInstalled = () => {
      deferredInstallPromptRef.current = null;
      setPwaInstallAvailable(false);
      setPwaIosInstallAvailable(false);
      setMessage("MOON adicionada ao seu dispositivo.");
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch((error) => {
        console.warn("NÃO FOI POSSÍVEL ATIVAR O APP MOON:", error);
      });
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  async function handleInstallMoon() {
    const deferredPrompt = deferredInstallPromptRef.current;

    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();

        const { outcome } = await deferredPrompt.userChoice;

        if (outcome === "accepted") {
          setPwaInstallAvailable(false);
          showToast({ title: "MOON INSTALADA", body: "A MOON foi adicionada ao seu dispositivo." });
        } else {
          showToast({ title: "INSTALAÇÃO CANCELADA", body: "Você pode adicionar a MOON à tela inicial quando quiser." });
        }
      } catch (error) {
        console.warn("NÃO FOI POSSÍVEL ABRIR A INSTALAÇÃO DA MOON:", error);
        showToast({ title: "INSTALAÇÃO INDISPONÍVEL", body: "Tente pelo menu do navegador e escolha Adicionar à tela inicial." });
      } finally {
        deferredInstallPromptRef.current = null;
      }

      return;
    }

    if (pwaIosInstallAvailable) {
      setMessage("");
      setShowIosInstallGuide(true);
      showToast({ title: "ADICIONE A MOON À TELA INICIAL", body: "Siga as instruções para instalar a MOON no seu iPhone." });
      return;
    }

    showToast({
      title: "ADICIONE A MOON À TELA INICIAL",
      body: "Abra o menu do navegador e escolha Instalar ou Adicionar à tela inicial.",
      duration: 6000,
    });
  }

  useEffect(() => {
    if (screen !== "verificationCamera") {
      if (verificationStreamRef.current) {
        verificationStreamRef.current.getTracks().forEach((track) => track.stop());
        verificationStreamRef.current = null;
      }

      if (verificationVideoRef.current) {
        verificationVideoRef.current.srcObject = null;
      }

      return;
    }

    let cancelled = false;

    async function startVerificationCamera() {
      setVerificationCameraLoading(true);
      setMessage("");

      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error("Seu navegador não permite acesso à câmera.");
        }

        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: "user",
          },
          audio: false,
        });

        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        verificationStreamRef.current = stream;

        if (verificationVideoRef.current) {
          verificationVideoRef.current.srcObject = stream;
          await verificationVideoRef.current.play().catch(() => {});
        }
      } catch (error) {
        console.error("ERRO AO ABRIR CÂMERA DE VERIFICAÇÃO:", error);

        if (!cancelled) {
          setMessage(
            error?.name === "NotAllowedError"
              ? "Permita o acesso à câmera para continuar a verificação."
              : error?.message || "Não foi possível acessar a câmera."
          );
        }
      } finally {
        if (!cancelled) {
          setVerificationCameraLoading(false);
        }
      }
    }

    startVerificationCamera();

    return () => {
      cancelled = true;

      if (verificationStreamRef.current) {
        verificationStreamRef.current.getTracks().forEach((track) => track.stop());
        verificationStreamRef.current = null;
      }

      if (verificationVideoRef.current) {
        verificationVideoRef.current.srcObject = null;
      }
    };
  }, [screen]);

  useEffect(() => {
    if (screen !== "verificationCamera") {
      setVerificationFaceDetected(false);
      setVerificationLivenessPassed(false);
      verificationFaceDetectorRef.current = null;
      verificationLastDetectionTimeRef.current = 0;
      verificationBlinkStateRef.current = "open";
      verificationBlinkDetectedRef.current = false;

      if (verificationDetectionFrameRef.current) {
        cancelAnimationFrame(verificationDetectionFrameRef.current);
        verificationDetectionFrameRef.current = null;
      }

      return;
    }

    let cancelled = false;

    async function startFaceDetection() {
      try {
        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
        );

        const landmarker = await FaceLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath:
              "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
            delegate: "GPU",
          },
          runningMode: "VIDEO",
          numFaces: 1,
          minFaceDetectionConfidence: 0.6,
          minFacePresenceConfidence: 0.6,
          minTrackingConfidence: 0.6,
          outputFaceBlendshapes: false,
        });

        if (cancelled) {
          landmarker.close();
          return;
        }

        verificationFaceDetectorRef.current = landmarker;

        const distance = (a, b) =>
          Math.hypot(a.x - b.x, a.y - b.y);

        const eyeAspectRatio = (landmarks, indices) => {
          const p1 = landmarks[indices[0]];
          const p2 = landmarks[indices[1]];
          const p3 = landmarks[indices[2]];
          const p4 = landmarks[indices[3]];
          const p5 = landmarks[indices[4]];
          const p6 = landmarks[indices[5]];

          return (
            (distance(p2, p6) + distance(p3, p5)) /
            (2 * distance(p1, p4))
          );
        };

        const detectFace = () => {
          if (cancelled) return;

          const video = verificationVideoRef.current;
          const faceLandmarker = verificationFaceDetectorRef.current;

          if (video && faceLandmarker && video.readyState >= 2 && video.videoWidth > 0) {
            const now = performance.now();

            if (now - verificationLastDetectionTimeRef.current >= 120) {
              verificationLastDetectionTimeRef.current = now;

              try {
                const result = faceLandmarker.detectForVideo(video, now);
                const landmarks = result?.faceLandmarks?.[0];
                const hasFace = Boolean(landmarks?.length);

                setVerificationFaceDetected(hasFace);

                if (hasFace && !verificationBlinkDetectedRef.current) {
                  const leftEar = eyeAspectRatio(landmarks, [33, 160, 158, 133, 153, 144]);
                  const rightEar = eyeAspectRatio(landmarks, [362, 385, 387, 263, 373, 380]);
                  const averageEar = (leftEar + rightEar) / 2;

                  if (averageEar < 0.20) {
                    verificationBlinkStateRef.current = "closed";
                  } else if (
                    averageEar > 0.24 &&
                    verificationBlinkStateRef.current === "closed"
                  ) {
                    verificationBlinkStateRef.current = "open";
                    verificationBlinkDetectedRef.current = true;
                    setVerificationLivenessPassed(true);
                    setMessage("Verificação concluída. Você pode continuar.");
                  }
                }
              } catch (error) {
                console.error("ERRO NA VERIFICAÇÃO FACIAL:", error);
              }
            }
          }

          verificationDetectionFrameRef.current = requestAnimationFrame(detectFace);
        };

        verificationDetectionFrameRef.current = requestAnimationFrame(detectFace);
      } catch (error) {
        console.error("ERRO AO INICIAR VERIFICAÇÃO FACIAL:", error);
        setVerificationFaceDetected(false);
        setVerificationLivenessPassed(false);
        setMessage("Não foi possível iniciar a verificação facial neste navegador.");
      }
    }

    startFaceDetection();

    return () => {
      cancelled = true;

      if (verificationDetectionFrameRef.current) {
        cancelAnimationFrame(verificationDetectionFrameRef.current);
        verificationDetectionFrameRef.current = null;
      }

      if (verificationFaceDetectorRef.current) {
        verificationFaceDetectorRef.current.close();
        verificationFaceDetectorRef.current = null;
      }
    };
  }, [screen]);

  useEffect(() => {
    const unlockAudio = () => {
      unlockNotificationAudio();
    };

    window.addEventListener("pointerdown", unlockAudio, { passive: true });
    window.addEventListener("keydown", unlockAudio);

    return () => {
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
    };
  }, []);

  useEffect(() => {
    if (!eventsIntroActive) return;

    const timeout = window.setTimeout(() => {
      setEventsIntroActive(false);
    }, 1100);

    return () => window.clearTimeout(timeout);
  }, [eventsIntroActive]);

  useEffect(() => {
    if (!currentUserId) return;

    loadPublicEvents();

    const channel = supabase
      .channel(`moon-events-${currentUserId}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "events" },
        () => {
          if (screen === "events") loadPublicEvents();
          if (screen === "adminEvents" && isAdmin) loadAdminEvents();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [currentUserId, screen, isAdmin]);

  useEffect(() => {
    if (!currentUserId) {
      setNotifications([]);
      setNotificationCount({ like: 0, message: 0, match: 0, boost: 0 });
      processedNotificationIdsRef.current = new Set();
      return;
    }

    let isMounted = true;

    async function startNotificationRealtime() {
      try {
        const { data, error } = await supabase
          .from("notifications")
          .select("*")
          .eq("user_id", currentUserId)
          .order("created_at", { ascending: false })
          .limit(100);

        if (error) throw error;

        if (!isMounted) return;

        const rows = data || [];
        setNotifications(rows);
        processedNotificationIdsRef.current = new Set(rows.map((item) => item.id));

        const unreadCounts = rows.reduce(
          (accumulator, item) => {
            if (!item.is_read && (item.type === "like" || item.type === "message" || item.type === "match" || item.type === "boost")) {
              accumulator[item.type] += 1;
            }
            return accumulator;
          },
          { like: 0, message: 0, match: 0, boost: 0 }
        );

        setNotificationCount(unreadCounts);
      } catch (error) {
        console.error("ERRO AO CARREGAR NOTIFICACOES:", error);
      }
    }

    startNotificationRealtime();

    const channel = supabase
      .channel(`moon-notifications-${currentUserId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "notifications",
          filter: `user_id=eq.${currentUserId}`,
        },
        (payload) => {
          const notification = payload.new;

          if (!notification?.id) return;
          if (processedNotificationIdsRef.current.has(notification.id)) return;

          processedNotificationIdsRef.current.add(notification.id);

          setNotifications((current) => [notification, ...current].slice(0, 100));

          if (notification.type === "like" || notification.type === "message" || notification.type === "match" || notification.type === "boost") {
            setNotificationCount((current) => ({
              ...current,
              [notification.type]: current[notification.type] + (notification.is_read ? 0 : 1),
            }));
          }

          if (notification.type === "like") {
            sendBrowserNotification(notification.title || "Nova curtida na MOON", notification.body || "Alguém curtiu você.", `moon-like-${notification.id}`);
            playNotificationSound();
          showToast({
              title: notification.title || "Nova curtida",
              body: notification.body || "Alguém curtiu você.",
            });
          } else if (notification.type === "message") {
          sendBrowserNotification(notification.title || "Nova mensagem na MOON", notification.body || "Você recebeu uma nova mensagem.", `moon-message-${notification.id}`);
          playNotificationSound();
            showToast({
              title: notification.title || "Nova mensagem",
              body: notification.body || "Você recebeu uma nova mensagem.",
            });
          } else if (notification.type === "match") {
            sendBrowserNotification("Vocês se conectaram 🌙", "Você tem um novo Match na MOON.", `moon-match-${notification.id}`);
            playNotificationSound();
            showToast({
              title: "Vocês se conectaram",
              body: "Você tem um novo Match na MOON.",
            });
          } else if (notification.type === "follow") {
            sendBrowserNotification(notification.title || "Novo seguidor na MOON", notification.body || "Alguém começou a seguir você.", `moon-follow-${notification.id}`);
            playNotificationSound();
            showToast({
              title: notification.title || "NOVO SEGUIDOR",
              body: notification.body || "Alguém começou a seguir você.",
            });
          } else if (notification.type === "screenshot") {
            playNotificationSound();
            showToast({
              title: "📸 CAPTURA DE TELA",
              body: "A outra pessoa tirou uma captura de tela.",
            });
          } else if (notification.type === "boost") {
            sendBrowserNotification("Você ganhou um Boost 🚀", "Um Boost foi concedido ao seu perfil. Ative quando quiser.", `moon-boost-${notification.id}`);
            playNotificationSound();
            showToast({
              title: "Você ganhou um Boost 🚀",
              body: "Um Boost foi concedido ao seu perfil. Ative quando quiser.",
            });
          } else if (notification.type === "profile_view_access") {
            sendBrowserNotification("👁 VIU VOCÊ LIBERADO", "O recurso Viu Você foi liberado para sua conta.", `moon-profile-view-${notification.id}`);
            playNotificationSound();
            showToast({
              title: "👁 VIU VOCÊ LIBERADO",
              body: "O recurso Viu Você foi liberado para sua conta.",
            });
          } else if (notification.type === "comment") {
            sendBrowserNotification(notification.title || "Novo comentário na MOON", notification.body || "Alguém comentou na sua publicação.", `moon-comment-${notification.id}`);
            playNotificationSound();
            showToast({
              title: notification.title || "NOVO COMENTÁRIO",
              body: notification.body || "Alguém comentou na sua publicação.",
            });
          }
        }
      )
      .subscribe();

    return () => {
      isMounted = false;
      supabase.removeChannel(channel);
    };
  }, [currentUserId, notificationSoundEnabled, siteNotificationsEnabled]);

  async function checkAdminStatus() {
    try {
      const { data, error } = await supabase.rpc("is_admin");
      if (error) { console.error("ERRO AO VERIFICAR ADMIN:", error); setIsAdmin(false); return false; }
      const admin = data === true;
      setIsAdmin(admin);
      return admin;
    } catch (error) { console.error("ERRO AO VERIFICAR ADMIN:", error); setIsAdmin(false); return false; }
  }

  async function searchAdminViewAccessProfiles(value) {
    setAdminViewAccessSearch(value);
    setAdminViewAccessSelectedProfile(null);
    const searchValue = value.trim();
    if (!searchValue) { setAdminViewAccessProfiles([]); return; }
    try {
      const isUuid = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/.test(searchValue);
      const query = supabase.from("profiles").select("id, name");
      const { data, error } = isUuid
        ? await query.eq("id", searchValue).limit(1)
        : await query.ilike("name", `%${searchValue}%`).limit(12);
      if (error) throw error;
      setAdminViewAccessProfiles(data || []);
    } catch (error) {
      console.error("ERRO AO BUSCAR PERFIS PARA VIU VOCÊ:", error);
      setAdminViewAccessProfiles([]);
      setMessage(error.message || "Não foi possível buscar o usuário.");
    }
  }

  async function loadAdminViewAccess() {
    const admin = await checkAdminStatus();
    if (!admin) { setMessage("Acesso restrito."); return; }
    setAdminViewAccessLoading(true);
    try {
      const { data, error } = await supabase.rpc("admin_list_profile_view_access");
      if (error) throw error;
      setAdminViewAccessRecords(data || []);
    } catch (error) {
      console.error("ERRO AO CARREGAR ACESSOS A VIU VOCÊ:", error);
      setMessage(error.message || "Não foi possível carregar os acessos.");
    } finally { setAdminViewAccessLoading(false); }
  }

  async function grantAdminViewAccess() {
    const admin = await checkAdminStatus();
    if (!admin) { setMessage("Acesso restrito."); return; }
    if (!adminViewAccessSelectedProfile?.id) { setMessage("Selecione um usuário para conceder o acesso."); return; }
    setAdminViewAccessSaving(true);
    setMessage("");
    try {
      const durationDays = adminViewAccessDuration === "permanent" ? null : Number(adminViewAccessDuration);
      if (durationDays !== null && durationDays !== 30) throw new Error("Selecione uma duração válida.");
      const { error } = await supabase.rpc("admin_grant_profile_view_access", { p_target_user_id: adminViewAccessSelectedProfile.id, p_duration_days: durationDays });
      if (error) throw error;
      setMessage(durationDays === null ? "Acesso permanente concedido." : "Acesso concedido por 30 dias.");
      setAdminViewAccessSelectedProfile(null);
      setAdminViewAccessSearch("");
      setAdminViewAccessProfiles([]);
      setAdminViewAccessDuration("30");
      await loadAdminViewAccess();
    } catch (error) {
      console.error("ERRO AO CONCEDER ACESSO A VIU VOCÊ:", error);
      setMessage(error.message || "Não foi possível conceder o acesso.");
    } finally { setAdminViewAccessSaving(false); }
  }

  async function revokeAdminViewAccess(userId) {
    const admin = await checkAdminStatus();
    if (!admin || !userId) { if (!admin) setMessage("Acesso restrito."); return; }
    try {
      const { error } = await supabase.rpc("admin_revoke_profile_view_access", { p_target_user_id: userId });
      if (error) throw error;
      setMessage("Acesso revogado.");
      await loadAdminViewAccess();
    } catch (error) {
      console.error("ERRO AO REVOGAR ACESSO A VIU VOCÊ:", error);
      setMessage(error.message || "Não foi possível revogar o acesso.");
    }
  }

  async function openAdminViewAccess() {
    const admin = await checkAdminStatus();
    if (!admin) { setMessage("Acesso restrito."); return; }
    setScreen("adminViewAccess");
    await loadAdminViewAccess();
  }

  async function loadAdminBoosts() {
    const admin = await checkAdminStatus();
    if (!admin) { setMessage("Acesso restrito."); return; }
    setAdminBoostLoading(true);
    try {
      const { data, error } = await supabase
        .from("profile_boosts")
        .select("id, user_id, starts_at, expires_at, active, status, duration_hours, activated_at, created_at")
        .order("created_at", { ascending: false });
      if (error) throw error;
      const boosts = data || [];
      const ids = [...new Set(boosts.map((item) => item.user_id).filter(Boolean))];
      let profiles = [];
      if (ids.length) {
        const { data: rows, error: profileError } = await supabase
          .from("profiles")
          .select("id, name")
          .in("id", ids);
        if (profileError) throw profileError;
        profiles = rows || [];
      }
      const byId = new Map(profiles.map((profile) => [profile.id, profile]));
      setAdminBoosts(boosts.map((boost) => ({ ...boost, profile: byId.get(boost.user_id) || null })));
    } catch (error) {
      console.error("ERRO AO CARREGAR BOOSTS:", error);
      setMessage(error.message || "Não foi possível carregar os boosts.");
    } finally {
      setAdminBoostLoading(false);
    }
  }

  async function searchAdminBoostProfiles(value) {
    setAdminBoostSearch(value);
    setAdminBoostSelectedProfile(null);

    const searchValue = value.trim();
    if (!searchValue) {
      setAdminBoostProfiles([]);
      return;
    }

    try {
      const isUuid = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/.test(searchValue);

      if (isUuid) {
        const { data, error } = await supabase
          .from("profiles")
          .select("id, name")
          .eq("id", searchValue)
          .limit(1);

        if (error) throw error;

        setAdminBoostProfiles(data || []);
        return;
      }

      if (searchValue.includes("@")) {
        const { data, error } = await supabase.rpc(
          "admin_find_user_by_email",
          {
            p_email: searchValue,
          }
        );

        if (error) throw error;

        setAdminBoostProfiles(data || []);
        return;
      }

      const { data, error } = await supabase
        .from("profiles")
        .select("id, name")
        .ilike("name", `%${searchValue}%`)
        .limit(12);

      if (error) throw error;

      setAdminBoostProfiles(data || []);
    } catch (error) {
      console.error("ERRO AO BUSCAR PERFIS PARA BOOST:", error);
      setAdminBoostProfiles([]);
      setMessage(error.message || "Não foi possível buscar o usuário.");
    }
  }

  async function createAdminBoost() {
    const admin = await checkAdminStatus();
    if (!admin) {
      setMessage("Acesso restrito.");
      return;
    }

    if (!adminBoostSelectedProfile?.id) {
      setMessage("Selecione um usuário para conceder o Boost.");
      return;
    }

    const hours = Number(adminBoostDuration);
    if (![1, 3, 5].includes(hours)) {
      setMessage("Selecione uma duração válida: 1h, 3h ou 5h.");
      return;
    }

    setAdminBoostSaving(true);
    setMessage("");

    try {
      const { data: boostId, error } = await supabase.rpc(
        "admin_grant_profile_boost",
        {
          target_user_id: adminBoostSelectedProfile.id,
          boost_duration_hours: hours,
        }
      );

      if (error) throw error;

      if (!boostId) {
        throw new Error("O Boost não foi criado.");
      }

      setMessage("Boost concedido. O usuário recebeu o Boost disponível para ativação.");
      setAdminBoostSelectedProfile(null);
      setAdminBoostSearch("");
      setAdminBoostProfiles([]);
      setAdminBoostDuration("1");
      await loadAdminBoosts();
    } catch (error) {
      console.error("ERRO AO CONCEDER BOOST:", error);
      setMessage(error?.message || "Não foi possível conceder o Boost.");
    } finally {
      setAdminBoostSaving(false);
    }
  }

  async function deactivateAdminBoost(boostId) {
    const admin = await checkAdminStatus();
    if (!admin) { setMessage("Acesso restrito."); return; }
    try {
      const { data: boost, error: boostError } = await supabase
        .from("profile_boosts")
        .select("id, status")
        .eq("id", boostId)
        .single();
      if (boostError) throw boostError;

      const nextUpdate = boost.status === "available"
        ? { active: false, status: "cancelled" }
        : { active: false, status: "used", expires_at: new Date().toISOString() };

      const { error } = await supabase
        .from("profile_boosts")
        .update(nextUpdate)
        .eq("id", boostId);
      if (error) throw error;
      setMessage(boost.status === "available" ? "Boost cancelado." : "Boost encerrado.");
      await loadAdminBoosts();
    } catch (error) {
      console.error("ERRO AO ENCERRAR BOOST:", error);
      setMessage(error.message || "Não foi possível encerrar o boost.");
    }
  }

  function formatBoostCountdown(totalSeconds) {
    const safe = Math.max(0, Number(totalSeconds) || 0);
    const hours = Math.floor(safe / 3600);
    const minutes = Math.floor((safe % 3600) / 60);
    const seconds = safe % 60;
    return [hours, minutes, seconds]
      .map((value) => String(value).padStart(2, "0"))
      .join(":");
  }

  async function loadUserBoosts() {
    if (!currentUserId) return;

    setUserBoostsLoading(true);
    try {
      const { data, error } = await supabase
        .from("profile_boosts")
        .select("id, user_id, status, duration_hours, starts_at, expires_at, activated_at, active, created_at")
        .eq("user_id", currentUserId)
        .order("created_at", { ascending: false });

      if (error) throw error;

      const boosts = data || [];
      const now = Date.now();
      const activeBoost = boosts.find(
        (boost) =>
          boost.status === "active" &&
          boost.active === true &&
          boost.expires_at &&
          new Date(boost.expires_at).getTime() > now
      ) || null;

      setUserBoosts(boosts);
      setUserActiveBoost(activeBoost);
      setBoostSecondsLeft(
        activeBoost
          ? Math.max(0, Math.floor((new Date(activeBoost.expires_at).getTime() - now) / 1000))
          : 0
      );
    } catch (error) {
      console.error("ERRO AO CARREGAR MEUS BOOSTS:", error);
      setMessage(error.message || "Não foi possível carregar seus Boosts.");
    } finally {
      setUserBoostsLoading(false);
    }
  }

  async function activateUserBoost(boostId) {
    if (!currentUserId || !boostId || boostActivatingId) return;

    setBoostActivatingId(boostId);
    setMessage("");

    try {
      const { data: existingActive, error: activeError } = await supabase
        .from("profile_boosts")
        .select("id, expires_at")
        .eq("user_id", currentUserId)
        .eq("status", "active")
        .eq("active", true)
        .gt("expires_at", new Date().toISOString())
        .limit(1)
        .maybeSingle();

      if (activeError) throw activeError;

      if (existingActive) {
        setMessage("Você já possui um Boost ativo.");
        return;
      }

      const { data: boost, error: boostError } = await supabase
        .from("profile_boosts")
        .select("id, duration_hours, status")
        .eq("id", boostId)
        .eq("user_id", currentUserId)
        .eq("status", "available")
        .maybeSingle();

      if (boostError) throw boostError;
      if (!boost) {
        setMessage("Este Boost não está mais disponível.");
        await loadUserBoosts();
        return;
      }

      const { error: activationError } = await supabase.rpc(
        "activate_profile_boost",
        {
          p_boost_id: boostId,
        }
      );

      if (activationError) throw activationError;

      setMessage("Boost ativado. Seu perfil já está sendo impulsionado. 🚀");
      await loadUserBoosts();
    } catch (error) {
      console.error("ERRO AO ATIVAR BOOST:", error);
      setMessage(error.message || "Não foi possível ativar o Boost.");
    } finally {
      setBoostActivatingId(null);
    }
  }

  useEffect(() => {
    if (screen !== "myBoosts" || !currentUserId) return;
    loadUserBoosts();
  }, [screen, currentUserId]);

  useEffect(() => {
    if (!userActiveBoost || !userActiveBoost.expires_at) return;

    const timer = window.setInterval(async () => {
      const remaining = Math.max(0, Math.floor((new Date(userActiveBoost.expires_at).getTime() - Date.now()) / 1000));
      setBoostSecondsLeft(remaining);

      if (remaining <= 0) {
        window.clearInterval(timer);
        try {
          await supabase
            .from("profile_boosts")
            .update({ active: false, status: "used" })
            .eq("id", userActiveBoost.id)
            .eq("user_id", currentUserId)
            .eq("status", "active");
        } catch (error) {
          console.error("ERRO AO ENCERRAR BOOST EXPIRADO:", error);
        }
        await loadUserBoosts();
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [userActiveBoost, currentUserId]);

  async function startBoostCheckout() {
    if (boostPurchaseLoading) return;

    setBoostPurchaseLoading(true);
    setMessage("");

    try {
      const { data: orderData, error: orderError } = await supabase.rpc("create_boost_order");

      if (orderError) throw orderError;

      const order = Array.isArray(orderData) ? orderData[0] : orderData;
      const boostOrderId = order?.id || orderData;

      if (!boostOrderId) {
        throw new Error("Não foi possível criar a compra do Boost.");
      }

      try {
        window.localStorage.setItem("moon_boost_pending_order_id", boostOrderId);
      } catch {}

      const { data: checkoutData, error: checkoutError } = await supabase.functions.invoke("create-mp-boost", {
        body: { boost_order_id: boostOrderId },
      });

      if (checkoutError) throw checkoutError;

      const checkoutUrl = checkoutData?.checkout_url || checkoutData?.init_point;
      if (!checkoutUrl) {
        throw new Error("O Mercado Pago não retornou o checkout.");
      }

      window.location.href = checkoutUrl;
    } catch (error) {
      console.error("ERRO AO ABRIR PAGAMENTO DO BOOST:", error);
      setMessage(error?.message || "Não foi possível iniciar o pagamento do Boost.");
    } finally {
      setBoostPurchaseLoading(false);
    }
  }

  async function startProfileViewCheckout() {
    if (profileViewPurchaseLoading) return;

    setProfileViewPurchaseLoading(true);
    setMessage("");

    try {
      const { data: orderData, error: orderError } = await supabase.rpc("create_profile_view_order");

      if (orderError) throw orderError;

      const order = Array.isArray(orderData) ? orderData[0] : orderData;
      const profileViewOrderId = order?.id || orderData;

      if (!profileViewOrderId) {
        throw new Error("Não foi possível criar a compra do Viu Você.");
      }

      try {
        window.localStorage.setItem("moon_profile_view_pending_order_id", profileViewOrderId);
      } catch {}

      const { data: checkoutData, error: checkoutError } = await supabase.functions.invoke("create-mp-profile-view", {
        body: { order_id: profileViewOrderId },
      });

      if (checkoutError) throw checkoutError;

      const checkoutUrl = checkoutData?.checkout_url || checkoutData?.init_point;
      if (!checkoutUrl) {
        throw new Error("O Mercado Pago não retornou o checkout.");
      }

      window.location.href = checkoutUrl;
    } catch (error) {
      console.error("ERRO AO ABRIR PAGAMENTO DO VIU VOCÊ:", error);
      setMessage(error?.message || "Não foi possível iniciar o pagamento do Viu Você.");
    } finally {
      setProfileViewPurchaseLoading(false);
    }
  }

  async function loadAdminReports() {
    if (!isAdmin) return;

    setAdminReportsLoading(true);
    setMessage("");

    try {
      const { data, error } = await supabase.rpc("get_admin_reports");

      if (error) throw error;

      const reports = data || [];
      const userIds = [...new Set(
        reports.flatMap((report) => [report.reporter_id, report.reported_user_id]).filter(Boolean)
      )];

      let profiles = [];

      if (userIds.length) {
        const { data: profileRows, error: profilesError } = await supabase
          .from("profiles")
          .select("id, name, birth_date, moderation_status")
          .in("id", userIds);

        if (profilesError) throw profilesError;

        profiles = profileRows || [];
      }

      const profileMap = new Map(profiles.map((profile) => [profile.id, profile]));

      const pendingCounts = reports.reduce((counts, report) => {
        if (report.status === "pending" && report.reported_user_id) {
          counts[report.reported_user_id] = (counts[report.reported_user_id] || 0) + 1;
        }
        return counts;
      }, {});

      setAdminReports(
        reports.map((report) => ({
          ...report,
          reporter: profileMap.get(report.reporter_id) || null,
          reported: profileMap.get(report.reported_user_id) || null,
          pendingReportCount: pendingCounts[report.reported_user_id] || 0,
        }))
      );
    } catch (error) {
      console.error("ERRO AO CARREGAR DENÚNCIAS:", error);
      setMessage(error.message || "Não foi possível carregar as denúncias.");
    } finally {
      setAdminReportsLoading(false);
    }
  }

  async function enforceCurrentUserStatus() {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.access_token) {
        return true;
      }

      const { data, error } = await supabase.functions.invoke(
        "enforce-user-status",
        {
          headers: {
            Authorization: `Bearer ${session.access_token}`,
          },
        }
      );

      if (error) {
        console.error("ERRO AO VERIFICAR STATUS DA CONTA:", error);
        return true;
      }

      if (data?.allowed === false && data?.reason === "banned") {
        await supabase.auth.signOut();
        setCurrentUserId(null);
        setAgeVerified(false);
        setProfile(null);
        setScreen("login");
        setMessage(data.message || "Esta conta foi banida da MOON.");
        return false;
      }

      return true;
    } catch (error) {
      console.error("ERRO AO VERIFICAR STATUS DA CONTA:", error);
      return true;
    }
  }

  function resetAdminEventForm() {
    setAdminEventForm({
      title: "",
      description: "",
      location: "",
      starts_at: "",
      ends_at: "",
      destination_url: "",
      is_active: true,
    });
  }

  async function loadAdminEvents() {
    const admin = await checkAdminStatus();
    if (!admin) {
      setMessage("Acesso restrito.");
      return;
    }

    setAdminEventsLoading(true);
    try {
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .order("starts_at", { ascending: true });

      if (error) throw error;
      const events = data || [];
      setAdminEvents(events);

      const eventIds = events.map((item) => item.id).filter(Boolean);
      if (eventIds.length) {
        const { data: orders, error: ordersError } = await supabase.rpc(
          "admin_list_event_orders",
          { p_event_ids: eventIds }
        );
        if (ordersError) throw ordersError;
        setAdminEventOrders(orders || []);
      } else {
        setAdminEventOrders([]);
      }
    } catch (error) {
      console.error("ERRO AO CARREGAR EVENTOS:", error);
      setMessage(error.message || "Não foi possível carregar os eventos.");
    } finally {
      setAdminEventsLoading(false);
    }
  }

  async function approveAdminEvent(eventId) {
    if (!eventId) return;
    const confirmed = window.confirm("Aprovar este evento e deixá-lo visível na MOON?");
    if (!confirmed) return;

    setAdminEventActionLoading(true);
    setMessage("");
    try {
      const { error } = await supabase.rpc("admin_approve_event", { p_event_id: eventId });
      if (error) throw error;
      setMessage("Evento aprovado e publicado.");
      await loadAdminEvents();
      await loadPublicEvents();
    } catch (error) {
      console.error("ERRO AO APROVAR EVENTO:", error);
      setMessage(error?.message || "Não foi possível aprovar o evento.");
    } finally {
      setAdminEventActionLoading(false);
    }
  }

  async function rejectAdminEvent(eventId) {
    if (!eventId) return;
    const reason = window.prompt("Informe o motivo da rejeição:", adminEventRejectReason || "");
    if (reason === null) return;

    setAdminEventActionLoading(true);
    setMessage("");
    try {
      const { error } = await supabase.rpc("admin_reject_event", {
        p_event_id: eventId,
        p_reason: reason.trim() || null,
      });
      if (error) throw error;
      setAdminEventRejectReason("");
      setMessage("Evento rejeitado.");
      await loadAdminEvents();
    } catch (error) {
      console.error("ERRO AO REJEITAR EVENTO:", error);
      setMessage(error?.message || "Não foi possível rejeitar o evento.");
    } finally {
      setAdminEventActionLoading(false);
    }
  }

  async function reopenAdminEvent(eventId) {
    if (!eventId) return;
    const confirmed = window.confirm("Reabrir este evento para análise?");
    if (!confirmed) return;

    setAdminEventActionLoading(true);
    setMessage("");
    try {
      const { error } = await supabase.rpc("admin_reopen_event", { p_event_id: eventId });
      if (error) throw error;
      setMessage("Evento reaberto para aprovação.");
      await loadAdminEvents();
    } catch (error) {
      console.error("ERRO AO REABRIR EVENTO:", error);
      setMessage(error?.message || "Não foi possível reabrir o evento.");
    } finally {
      setAdminEventActionLoading(false);
    }
  }

  async function loadPublicEvents() {
    try {
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .eq("is_active", true)
        .eq("approval_status", "approved")
        .order("starts_at", { ascending: true });

      if (error) throw error;
      setAdminEvents(data || []);
    } catch (error) {
      console.error("ERRO AO CARREGAR EVENTOS:", error);
      setAdminEvents([]);
    }
  }

  function getFilteredPublicEvents() {
    const now = new Date();
    const search = eventSearchTerm.trim().toLowerCase();
    const city = eventCityFilter.trim().toLowerCase();

    function startOfDay(date) {
      const value = new Date(date);
      value.setHours(0, 0, 0, 0);
      return value;
    }

    function endOfDay(date) {
      const value = new Date(date);
      value.setHours(23, 59, 59, 999);
      return value;
    }

    const today = startOfDay(now);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const weekStart = new Date(today);
    const dayOfWeek = weekStart.getDay();
    const daysSinceMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
    weekStart.setDate(weekStart.getDate() - daysSinceMonday);

    const nextWeekStart = new Date(weekStart);
    nextWeekStart.setDate(nextWeekStart.getDate() + 7);

    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const nextMonthStart = new Date(now.getFullYear(), now.getMonth() + 1, 1);

    return adminEvents
      .filter((event) => {
        if (!event.is_active || event.approval_status !== "approved") return false;
        if (new Date(event.starts_at).getTime() < Date.now() - 86400000) return false;

        const title = String(event.title || "").toLowerCase();
        const location = String(event.location || "").toLowerCase();
        const description = String(event.description || "").toLowerCase();

        if (search && !`${title} ${location} ${description}`.includes(search)) {
          return false;
        }

        if (city && !location.includes(city)) {
          return false;
        }

        const eventDate = new Date(event.starts_at);

        if (eventDateFilter === "today") {
          if (eventDate < today || eventDate > endOfDay(today)) return false;
        } else if (eventDateFilter === "tomorrow") {
          if (eventDate < tomorrow || eventDate > endOfDay(tomorrow)) return false;
        } else if (eventDateFilter === "thisWeek") {
          if (eventDate < weekStart || eventDate >= nextWeekStart) return false;
        } else if (eventDateFilter === "nextWeek") {
          const afterNextWeek = new Date(nextWeekStart);
          afterNextWeek.setDate(afterNextWeek.getDate() + 7);
          if (eventDate < nextWeekStart || eventDate >= afterNextWeek) return false;
        } else if (eventDateFilter === "thisMonth") {
          if (eventDate < monthStart || eventDate >= nextMonthStart) return false;
        } else if (eventDateFilter === "nextMonth") {
          if (eventDate < nextMonthStart || eventDate >= new Date(now.getFullYear(), now.getMonth() + 2, 1)) return false;
        }

        return true;
      })
      .sort((a, b) => new Date(a.starts_at).getTime() - new Date(b.starts_at).getTime());
  }

  function applyEventFilters() {
    setEventSearchTerm(eventSearchDraft.trim());
    setEventCityFilter(eventCityDraft.trim());
    setEventDateFilter(eventDateDraft);
  }

  function clearEventFilters() {
    setEventSearchDraft("");
    setEventCityDraft("");
    setEventDateDraft("all");
    setEventSearchTerm("");
    setEventCityFilter("");
    setEventDateFilter("all");
  }

  async function loadEventPlans() {
    try {
      const { data, error } = await supabase
        .from("event_plans")
        .select("*")
        .eq("is_active", true)
        .order("price", { ascending: true });

      if (error) throw error;
      setEventPlans(data || []);
    } catch (error) {
      console.error("ERRO AO CARREGAR PLANOS DE EVENTOS:", error);
      setEventPlans([]);
    }
  }

  async function startOrganizerSubscriptionCheckout() {
    setOrganizerActionLoading(true);
    setOrganizerActionStatus("Preparando a assinatura MOON EVENTOS...");
    try {
      const { data, error } = await supabase.functions.invoke("create-mp-organizer-checkout", { body: { price: 19.90, currency: "BRL" } });
      if (error) throw error;
      const checkoutUrl = data?.checkout_url || data?.init_point;
      if (!checkoutUrl) throw new Error("O Mercado Pago não retornou o link de pagamento.");
      try { window.localStorage.setItem("moon_organizer_checkout_started", "true"); } catch {}
      window.location.href = checkoutUrl;
    } catch (error) {
      console.error("ERRO AO ABRIR ASSINATURA MOON EVENTOS:", error);
      setOrganizerActionStatus(error?.message || "Não foi possível abrir o pagamento da assinatura.");
    } finally { setOrganizerActionLoading(false); }
  }

  async function saveOrganizerProfile(event) {
    event.preventDefault();
    const displayName = organizerSetupForm.display_name.trim();
    if (!displayName) { setOrganizerActionStatus("Informe o nome público do promoter ou estabelecimento."); return; }
    setOrganizerActionLoading(true);
    setOrganizerActionStatus("Salvando perfil profissional...");
    try {
      const { data: userData, error: userError } = await supabase.auth.getUser();
      if (userError || !userData?.user) throw new Error("Entre na sua conta para concluir o perfil profissional.");
      const { data: subscription, error: subscriptionError } = await supabase.from("moon_organizer_subscriptions").select("id,status").eq("user_id", userData.user.id).eq("status", "active").order("created_at", { ascending: false }).limit(1).maybeSingle();
      if (subscriptionError) throw subscriptionError;
      if (!subscription) throw new Error("Ative primeiro sua assinatura MOON EVENTOS de R$ 19,90 por mês.");
      const payload = { user_id: userData.user.id, subscription_id: subscription.id, display_name: displayName, organization_type: organizerSetupForm.organization_type, description: organizerSetupForm.description.trim() || null, city: organizerSetupForm.city.trim() || null, is_active: true, updated_at: new Date().toISOString() };
      const { data, error } = await supabase.from("moon_organizer_profiles").upsert(payload, { onConflict: "user_id" }).select("*").single();
      if (error) throw error;
      setOrganizerProfile(data);
      try { window.localStorage.removeItem("moon_organizer_onboarding_pending"); } catch {}
      setOrganizerActionStatus("Perfil profissional criado. Você já pode publicar eventos ilimitados.");
      setScreen("events");
    } catch (error) {
      console.error("ERRO AO SALVAR PERFIL PROFISSIONAL:", error);
      setOrganizerActionStatus(error?.message || "Não foi possível salvar o perfil profissional.");
    } finally { setOrganizerActionLoading(false); }
  }

  async function loadOrganizerProfile() {
    if (!currentUserId) { setOrganizerProfile(null); return; }
    try {
      const { data, error } = await supabase.from("moon_organizer_profiles").select("*").eq("user_id", currentUserId).eq("is_active", true).maybeSingle();
      if (error) throw error;
      if (!data) { setOrganizerProfile(null); return; }
      const { data: subscription, error: subscriptionError } = await supabase.from("moon_organizer_subscriptions").select("status,current_period_end").eq("id", data.subscription_id).eq("user_id", currentUserId).maybeSingle();
      if (subscriptionError) throw subscriptionError;
      setOrganizerProfile(subscription?.status === "active" ? data : null);
    } catch (error) {
      console.warn("PERFIL DE ORGANIZADOR AINDA NÃO DISPONÍVEL:", error?.message || error);
      setOrganizerProfile(null);
    }
  }

  useEffect(() => {
    loadOrganizerProfile();
    if (!currentUserId) return;
    let returned = false;
    try { returned = window.localStorage.getItem("moon_organizer_payment_returned") === "true"; } catch {}
    if (!returned) return;
    (async () => {
      try {
        const { data, error } = await supabase.from("moon_organizer_subscriptions").select("id,status").eq("user_id", currentUserId).eq("status", "active").order("created_at", { ascending: false }).limit(1).maybeSingle();
        if (error) throw error;
        if (data) { setScreen("organizerSetup"); setOrganizerActionStatus("Pagamento confirmado. Agora complete seu perfil profissional."); }
        else { setScreen("organizerSubscription"); setOrganizerActionStatus("Estamos aguardando a confirmação do pagamento pelo Mercado Pago. Se você acabou de pagar, aguarde um instante e entre novamente."); }
      } catch (error) { console.warn("NÃO FOI POSSÍVEL CONFERIR A ASSINATURA:", error); setScreen("organizerSubscription"); }
      finally { try { window.localStorage.removeItem("moon_organizer_payment_returned"); window.localStorage.removeItem("moon_organizer_checkout_started"); } catch {} }
    })();
  }, [currentUserId]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (!params.has("organizer_payment")) return;
    try { window.localStorage.setItem("moon_organizer_payment_returned", "true"); } catch {}
    window.history.replaceState({}, document.title, window.location.pathname);
  }, []);

  function resetUserEventForm() {
    setEventPublishForm({
      title: "",
      description: "",
      location: "",
      starts_at: "",
      ends_at: "",
      destination_url: "",
    });
    setEventPublishImageFile(null);
    setEventPublishStatus("");
  }

  async function openEventPublisher() {
    setMessage("");
    setEventPublishStatus("");
    await loadEventPlans();
    setEventPublishOpen(true);
    setEventPublishPlan(null);
    setScreen("eventPublish");
  }

  function closeEventPublisher() {
    setEventPublishOpen(false);
    setEventPublishPlan(null);
    resetUserEventForm();
    setScreen("events");
  }

  async function startEventCheckout(plan) {
    if (!plan) {
      setEventPublishStatus("Escolha uma opção para continuar.");
      return;
    }

    if (plan.slug === "moon-eventos-pro") {
      setEventPublishStatus("Esta assinatura não está mais disponível. Escolha uma divulgação avulsa ou o pacote de 8 divulgações.");
      return;
    }

    setEventPublishLoading(true);
    setEventPublishStatus("Preparando seu pagamento...");

    try {
      const { data: orderData, error: orderError } = await supabase.rpc("create_event_purchase", {
        p_plan_id: plan.id,
      });

      if (orderError) throw orderError;

      const order = Array.isArray(orderData) ? orderData[0] : orderData;
      if (!order?.id) {
        throw new Error("Não foi possível criar a compra do evento.");
      }

      setEventPaymentOrderId(order.id);
      setEventPublishPlan(plan);

      try {
        window.localStorage.setItem("moon_event_pending_order_id", order.id);
        window.localStorage.setItem("moon_event_pending_plan_slug", plan.slug);
      } catch {}

      setEventPublishStatus("Abrindo pagamento...");

      const { data: checkoutData, error: checkoutError } = await supabase.functions.invoke("create-mp-event", {
        body: { event_order_id: order.id },
      });

      if (checkoutError) throw checkoutError;

      const checkoutUrl = checkoutData?.checkout_url || checkoutData?.init_point;
      if (!checkoutUrl) {
        throw new Error("O Mercado Pago não retornou o checkout.");
      }

      window.location.href = checkoutUrl;
    } catch (error) {
      console.error("ERRO AO ABRIR PAGAMENTO DO EVENTO:", error);
      setEventPublishStatus(error?.message || "Não foi possível iniciar o pagamento.");
    } finally {
      setEventPublishLoading(false);
    }
  }

  async function submitOrganizerEventUnlimited() {
    if (!organizerProfile || !currentUserId) { setEventPublishStatus("É necessário ter uma assinatura MOON EVENTOS ativa para publicar."); return; }
    const title = eventPublishForm.title.trim();
    const description = eventPublishForm.description.trim();
    const location = eventPublishForm.location.trim();
    const destinationUrl = eventPublishForm.destination_url.trim();
    if (!title) { setEventPublishStatus("Informe o nome do evento."); return; }
    if (!eventPublishForm.starts_at) { setEventPublishStatus("Informe a data e hora do evento."); return; }
    if (eventPublishForm.ends_at && new Date(eventPublishForm.ends_at).getTime() < new Date(eventPublishForm.starts_at).getTime()) { setEventPublishStatus("O término não pode ser antes do início."); return; }
    if (destinationUrl) { try { const url = new URL(destinationUrl); if (!["http:", "https:"].includes(url.protocol)) throw new Error(); } catch { setEventPublishStatus("Informe um link válido começando com https:// ou http://."); return; } }
    if (eventPublishImageFile && (!eventPublishImageFile.type.startsWith("image/") || eventPublishImageFile.size > 8 * 1024 * 1024)) { setEventPublishStatus("Selecione uma imagem de até 8 MB."); return; }
    setEventPublishLoading(true); setEventPublishStatus("Enviando seu evento para análise...");
    try {
      const { data: eventId, error } = await supabase.rpc("create_organizer_event", { p_title: title, p_description: description || null, p_location: location || null, p_starts_at: new Date(eventPublishForm.starts_at).toISOString(), p_ends_at: eventPublishForm.ends_at ? new Date(eventPublishForm.ends_at).toISOString() : null, p_destination_url: destinationUrl || null });
      if (error) throw error;
      const id = Array.isArray(eventId) ? eventId[0] : eventId;
      if (!id) throw new Error("Não foi possível identificar o evento criado.");
      if (eventPublishImageFile) {
        const extension = eventPublishImageFile.name.split(".").pop()?.toLowerCase() || "jpg";
        const filePath = `user/${id}/${crypto.randomUUID()}.${extension}`;
        setEventPublishStatus("Enviando a foto do evento...");
        const { error: uploadError } = await supabase.storage.from("event-images").upload(filePath, eventPublishImageFile, { cacheControl: "3600", upsert: false });
        if (uploadError) throw uploadError;
        const { data: publicData } = supabase.storage.from("event-images").getPublicUrl(filePath);
        const { error: imageError } = await supabase.rpc("user_set_event_image", { p_event_id: id, p_image_url: publicData.publicUrl });
        if (imageError) throw imageError;
      }
      setEventPublishStatus("EVENTO ENVIADO PARA ANÁLISE. Recebemos os dados do seu evento. Nossa equipe irá analisar as informações enviadas. A publicação poderá ocorrer em até 24 horas.");
      setEventPublishForm({ title: "", description: "", location: "", starts_at: "", ends_at: "", destination_url: "" });
      setEventPublishImageFile(null);
    } catch (error) { console.error("ERRO AO ENVIAR EVENTO DO ORGANIZADOR:", error); setEventPublishStatus(error?.message || "Não foi possível enviar o evento para análise."); }
    finally { setEventPublishLoading(false); }
  }

  async function submitUserEvent() {
    if (!eventPaymentReturned || !eventPaymentOrderId) {
      setEventPublishStatus("Primeiro escolha uma divulgação e conclua o pagamento.");
      return;
    }

    const title = eventPublishForm.title.trim();
    const description = eventPublishForm.description.trim();
    const location = eventPublishForm.location.trim();
    const destinationUrl = eventPublishForm.destination_url.trim();

    if (!title) {
      setEventPublishStatus("Informe o nome do evento.");
      return;
    }
    if (!eventPublishForm.starts_at) {
      setEventPublishStatus("Informe a data e hora do evento.");
      return;
    }
    if (eventPublishForm.ends_at && new Date(eventPublishForm.ends_at).getTime() < new Date(eventPublishForm.starts_at).getTime()) {
      setEventPublishStatus("O término não pode ser antes do início.");
      return;
    }
    if (destinationUrl) {
      try {
        const url = new URL(destinationUrl);
        if (!["http:", "https:"].includes(url.protocol)) throw new Error();
      } catch {
        setEventPublishStatus("Informe um link válido começando com https:// ou http://.");
        return;
      }
    }
    if (eventPublishImageFile && !eventPublishImageFile.type.startsWith("image/")) {
      setEventPublishStatus("Selecione uma imagem válida.");
      return;
    }
    if (eventPublishImageFile && eventPublishImageFile.size > 8 * 1024 * 1024) {
      setEventPublishStatus("A imagem deve ter no máximo 8 MB.");
      return;
    }

    setEventPublishLoading(true);
    setEventPublishStatus("Enviando seu evento para análise...");

    try {
      // A criação do evento será concluída pela RPC do novo fluxo de compras.
      const { data: eventId, error: createError } = await supabase.rpc("create_event_from_purchase", {
        p_event_order_id: eventPaymentOrderId,
        p_title: title,
        p_description: description || null,
        p_location: location || null,
        p_starts_at: new Date(eventPublishForm.starts_at).toISOString(),
        p_ends_at: eventPublishForm.ends_at ? new Date(eventPublishForm.ends_at).toISOString() : null,
        p_destination_url: destinationUrl || null,
      });

      if (createError) throw createError;

      const eventIdValue = Array.isArray(eventId) ? eventId[0] : eventId;
      if (!eventIdValue) throw new Error("Não foi possível criar o evento para análise.");

      if (eventPublishImageFile) {
        const extension = eventPublishImageFile.name.split(".").pop()?.toLowerCase() || "jpg";
        const filePath = `user/${eventIdValue}/${crypto.randomUUID()}.${extension}`;

        setEventPublishStatus("Enviando a foto do evento...");

        const { error: uploadError } = await supabase.storage
          .from("event-images")
          .upload(filePath, eventPublishImageFile, {
            cacheControl: "3600",
            upsert: false,
          });

        if (uploadError) throw uploadError;

        const { data: publicData } = supabase.storage
          .from("event-images")
          .getPublicUrl(filePath);

        const { error: imageError } = await supabase.rpc("user_set_event_image", {
          p_event_id: eventIdValue,
          p_image_url: publicData.publicUrl,
        });

        if (imageError) throw imageError;
      }

      try {
        window.localStorage.removeItem("moon_event_pending_order_id");
        window.localStorage.removeItem("moon_event_pending_plan_slug");
      } catch {}

      setEventPublishStatus("EVENTO EM ANÁLISE. A equipe MOON irá conferir o pagamento e os dados enviados. A publicação ocorrerá em até 24 horas.");
      setEventPublishLoading(false);
    } catch (error) {
      console.error("ERRO AO ENVIAR EVENTO PARA ANÁLISE:", error);
      setEventPublishStatus(error?.message || "Não foi possível enviar o evento para análise.");
      setEventPublishLoading(false);
    }
  }

  async function saveAdminEvent(event) {
    event?.preventDefault();
    const admin = await checkAdminStatus();
    if (!admin) {
      setMessage("Acesso restrito.");
      return;
    }

    if (!adminEventForm.title.trim()) {
      setMessage("Informe o nome do evento.");
      return;
    }

    if (!adminEventForm.starts_at) {
      setMessage("Informe a data e hora do evento.");
      return;
    }

    if (adminEventForm.ends_at && new Date(adminEventForm.ends_at).getTime() < new Date(adminEventForm.starts_at).getTime()) {
      setMessage("O término não pode ser antes do início.");
      return;
    }

    if (adminEventForm.destination_url.trim()) {
      try {
        const url = new URL(adminEventForm.destination_url.trim());
        if (!["http:", "https:"].includes(url.protocol)) throw new Error();
      } catch {
        setMessage("Informe um link válido começando com https:// ou http://.");
        return;
      }
    }

    setAdminEventSaving(true);
    setMessage("");

    try {
      const { data: createdEvent, error } = await supabase.rpc("admin_create_event", {
        p_title: adminEventForm.title.trim(),
        p_description: adminEventForm.description.trim() || null,
        p_location: adminEventForm.location.trim() || null,
        p_starts_at: new Date(adminEventForm.starts_at).toISOString(),
        p_ends_at: adminEventForm.ends_at ? new Date(adminEventForm.ends_at).toISOString() : null,
        p_destination_url: adminEventForm.destination_url.trim() || null,
        p_is_active: Boolean(adminEventForm.is_active),
      });

      if (error) throw error;

      const createdRow = Array.isArray(createdEvent) ? createdEvent[0] : createdEvent;

      if (adminEventImageFile && createdRow?.id) {
        const fileExtension =
          adminEventImageFile.name.split(".").pop()?.toLowerCase() || "jpg";
        const filePath = `admin/${createdRow.id}-${crypto.randomUUID()}.${fileExtension}`;

        const { error: uploadError } = await supabase.storage
          .from("event-images")
          .upload(filePath, adminEventImageFile, {
            cacheControl: "3600",
            upsert: false,
          });

        if (uploadError) throw uploadError;

        const { data: publicData } = supabase.storage
          .from("event-images")
          .getPublicUrl(filePath);

        const { error: imageRpcError } = await supabase.rpc(
          "admin_set_event_image",
          {
            p_event_id: createdRow.id,
            p_image_url: publicData.publicUrl,
          }
        );

        if (imageRpcError) throw imageRpcError;
      }

      setMessage("Evento publicado com sucesso.");
      resetAdminEventForm();
      await loadAdminEvents();
    } catch (error) {
      console.error("ERRO AO CRIAR EVENTO:", error);
      setMessage(error.message || "Não foi possível criar o evento.");
    } finally {
      setAdminEventSaving(false);
    }
  }

  async function toggleAdminEvent(event) {
    const admin = await checkAdminStatus();
    if (!admin || !event?.id) {
      if (!admin) setMessage("Acesso restrito.");
      return;
    }

    try {
      const { error } = await supabase.rpc("admin_update_event", {
        p_event_id: event.id,
        p_title: event.title,
        p_description: event.description || null,
        p_location: event.location || null,
        p_starts_at: event.starts_at,
        p_ends_at: event.ends_at || null,
        p_destination_url: event.destination_url || null,
        p_is_active: !event.is_active,
      });
      if (error) throw error;
      await loadAdminEvents();
    } catch (error) {
      console.error("ERRO AO ATUALIZAR EVENTO:", error);
      setMessage(error.message || "Não foi possível atualizar o evento.");
    }
  }

  async function deleteAdminEvent(event) {
    const admin = await checkAdminStatus();
    if (!admin || !event?.id) {
      if (!admin) setMessage("Acesso restrito.");
      return;
    }

    if (!window.confirm(`Excluir o evento "${event.title}"?`)) return;

    try {
      const { error } = await supabase.rpc("admin_delete_event", { p_event_id: event.id });
      if (error) throw error;
      await loadAdminEvents();
      setMessage("Evento excluído.");
    } catch (error) {
      console.error("ERRO AO EXCLUIR EVENTO:", error);
      setMessage(error.message || "Não foi possível excluir o evento.");
    }
  }

  function resetAdminEventForm() {
    setAdminEventForm({
      title: "",
      description: "",
      location: "",
      starts_at: "",
      ends_at: "",
      destination_url: "",
      is_active: true,
    });
    setAdminEventImageFile(null);
  }

  async function loadAdvertisements() {
    if (!isAdmin) return;

    setAdvertisementsLoading(true);

    try {
      const { data, error } = await supabase
        .from("advertisements")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      setAdvertisements(data || []);
    } catch (error) {
      console.error("ERRO AO CARREGAR PUBLICIDADES:", error);
      setMessage(error.message || "Não foi possível carregar as publicidades.");
    } finally {
      setAdvertisementsLoading(false);
    }
  }

  function resetAdvertisementForm() {
    setAdvertisementForm({
      company_name: "",
      title: "",
      description: "",
      destination_url: "",
      cta_text: "SAIBA MAIS",
      starts_at: "",
      ends_at: "",
      is_active: false,
      display_frequency: 8,
    });
    setAdvertisementImageFile(null);
  }

  async function handleCreateAdvertisement(event) {
    event?.preventDefault();

    if (!advertisementForm.company_name.trim()) {
      setMessage("Informe o nome da empresa.");
      return;
    }

    if (!advertisementForm.title.trim()) {
      setMessage("Informe o título do anúncio.");
      return;
    }

    if (!advertisementImageFile) {
      setMessage("Selecione uma imagem para o anúncio.");
      return;
    }

    if (advertisementForm.destination_url.trim()) {
      try {
        const url = new URL(advertisementForm.destination_url.trim());
        if (!["http:", "https:"].includes(url.protocol)) {
          throw new Error();
        }
      } catch {
        setMessage("Informe um link válido começando com https:// ou http://.");
        return;
      }
    }

    const frequency = Number(advertisementForm.display_frequency);

    if (!Number.isInteger(frequency) || frequency <= 0) {
      setMessage("A frequência deve ser um número maior que zero.");
      return;
    }

    setAdvertisementSaving(true);
    setMessage("");

    try {
      const fileExtension =
        advertisementImageFile.name.split(".").pop()?.toLowerCase() || "jpg";

      const safeCompanyName = advertisementForm.company_name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 50);

      const filePath = `admin/${crypto.randomUUID()}-${safeCompanyName || "anuncio"}.${fileExtension}`;

      const { error: uploadError } = await supabase.storage
        .from("advertisement-images")
        .upload(filePath, advertisementImageFile, {
          cacheControl: "3600",
          upsert: false,
        });

      if (uploadError) throw uploadError;

      const {
        data: { publicUrl },
      } = supabase.storage
        .from("advertisement-images")
        .getPublicUrl(filePath);

      const { data: newAdvertisementId, error: rpcError } = await supabase.rpc(
        "admin_create_advertisement",
        {
          p_company_name: advertisementForm.company_name.trim(),
          p_title: advertisementForm.title.trim(),
          p_description: advertisementForm.description.trim() || null,
          p_image_url: publicUrl,
          p_destination_url: advertisementForm.destination_url.trim() || null,
          p_cta_text: advertisementForm.cta_text.trim() || "SAIBA MAIS",
          p_starts_at: advertisementForm.starts_at
            ? new Date(advertisementForm.starts_at).toISOString()
            : new Date().toISOString(),
          p_ends_at: advertisementForm.ends_at
            ? new Date(advertisementForm.ends_at).toISOString()
            : null,
          p_is_active: advertisementForm.is_active,
          p_display_frequency: frequency,
        }
      );

      if (rpcError) {
        await supabase.storage.from("advertisement-images").remove([filePath]);
        throw rpcError;
      }

      console.log("PUBLICIDADE CRIADA:", newAdvertisementId);

      resetAdvertisementForm();
      setShowAdvertisementForm(false);
      setMessage("Publicidade criada com sucesso.");
      await loadAdvertisements();
    } catch (error) {
      console.error("ERRO AO CRIAR PUBLICIDADE:", error);
      setMessage(error.message || "Não foi possível criar a publicidade.");
    } finally {
      setAdvertisementSaving(false);
    }
  }

  async function handleToggleAdvertisement(advertisement) {
    if (!advertisement?.id) return;

    try {
      const { error } = await supabase
        .from("advertisements")
        .update({
          is_active: !advertisement.is_active,
          updated_at: new Date().toISOString(),
        })
        .eq("id", advertisement.id);

      if (error) throw error;

      setMessage(
        advertisement.is_active
          ? "Publicidade pausada."
          : "Publicidade ativada."
      );

      await loadAdvertisements();
    } catch (error) {
      console.error("ERRO AO ALTERAR PUBLICIDADE:", error);
      setMessage(error.message || "Não foi possível alterar a publicidade.");
    }
  }

  async function handleDeleteAdvertisement(advertisement) {
    if (!advertisement?.id) return;

    const confirmed = window.confirm(
      `Excluir a publicidade de "${advertisement.company_name}"?`
    );

    if (!confirmed) return;

    try {
      const { error } = await supabase
        .from("advertisements")
        .delete()
        .eq("id", advertisement.id);

      if (error) throw error;

      if (advertisement.image_url) {
        try {
          const imageUrl = new URL(advertisement.image_url);
          const marker = "/storage/v1/object/public/advertisement-images/";
          const markerIndex = imageUrl.pathname.indexOf(marker);

          if (markerIndex !== -1) {
            const storagePath = decodeURIComponent(
              imageUrl.pathname.slice(markerIndex + marker.length)
            );

            await supabase.storage
              .from("advertisement-images")
              .remove([storagePath]);
          }
        } catch (storageError) {
          console.warn("NÃO FOI POSSÍVEL REMOVER A IMAGEM:", storageError);
        }
      }

      setMessage("Publicidade excluída.");
      await loadAdvertisements();
    } catch (error) {
      console.error("ERRO AO EXCLUIR PUBLICIDADE:", error);
      setMessage(error.message || "Não foi possível excluir a publicidade.");
    }
  }

  async function handleAdminReview(report) {
    if (!report?.id || !adminAction) {
      setMessage("Selecione uma ação administrativa.");
      return;
    }

    if (adminAction === "suspend" || adminAction === "ban") {
      const actionLabel = adminAction === "suspend" ? "SUSPENDER" : "BANIR";
      const confirmed = window.confirm(
        `Deseja realmente ${actionLabel.toLowerCase()} este perfil?`
      );

      if (!confirmed) return;
    }

    setAdminActionLoading(true);
    setMessage("");

    try {
      const { error } = await supabase.rpc("admin_review_report", {
        target_report_id: report.id,
        action: adminAction,
        note: adminActionNote.trim() || null,
      });

      if (error) throw error;

      setAdminActionReportId(null);
      setAdminAction("");
      setAdminActionNote("");
      setMessage("Ação administrativa registrada com sucesso.");

      await loadAdminReports();
      await loadAdminStats();
    } catch (error) {
      console.error("ERRO AO APLICAR AÇÃO ADMINISTRATIVA:", error);
      setMessage(error.message || "Não foi possível aplicar a ação administrativa.");
    } finally {
      setAdminActionLoading(false);
    }
  }

  async function loadAdminStats() {
    if (!isAdmin) return;
    setAdminLoading(true);
    setMessage("");
    try {
      const [users, active, likes, conversations, messages, reports, blocks, support] = await Promise.all([
        supabase.from("profiles").select("id", { count: "exact", head: true }),
        supabase.from("profiles").select("id", { count: "exact", head: true }).eq("is_active", true),
        supabase.from("likes").select("id", { count: "exact", head: true }),
        supabase.from("conversations").select("id", { count: "exact", head: true }),
        supabase.from("messages").select("id", { count: "exact", head: true }),
        supabase.from("reports").select("id", { count: "exact", head: true }),
        supabase.from("blocked_users").select("id", { count: "exact", head: true }),
        supabase.from("support_tickets").select("id", { count: "exact", head: true }).neq("status", "resolved"),
      ]);
      const err = [users, active, likes, conversations, messages, reports, blocks, support].find(r => r.error)?.error;
      if (err) throw err;
      setAdminStats({ totalUsers: users.count || 0, activeUsers: active.count || 0, likes: likes.count || 0, conversations: conversations.count || 0, messages: messages.count || 0, reports: reports.count || 0, blocks: blocks.count || 0, support: support.count || 0 });
    } catch (error) { console.error("ERRO AO CARREGAR PAINEL ADMIN:", error); setMessage(error.message || "Não foi possível carregar o painel administrativo."); }
    finally { setAdminLoading(false); }
  }

  async function openAdminPanel() {
    const admin = await checkAdminStatus();
    if (!admin) { setMessage("Acesso restrito."); return; }
    setScreen("admin");
    await loadAdminStats();
  }

  async function handleSubmitSupportTicket(event) {
    event?.preventDefault();

    const subject = supportForm.subject.trim();
    const description = supportForm.description.trim();

    if (!subject) {
      setMessage("Informe o assunto do chamado.");
      return;
    }

    if (!description) {
      setMessage("Descreva sua dúvida ou problema.");
      return;
    }

    if (subject.length > 120) {
      setMessage("O assunto pode ter no máximo 120 caracteres.");
      return;
    }

    if (description.length > 3000) {
      setMessage("A descrição pode ter no máximo 3000 caracteres.");
      return;
    }

    setSupportSubmitting(true);
    setMessage("");
    if (reportSubmitting) return;
    setReportSubmitting(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        setMessage("Sua sessão expirou. Entre novamente para abrir um chamado.");
        return;
      }

      const { error } = await supabase
        .from("support_tickets")
        .insert({
          user_id: user.id,
          category: supportForm.category,
          subject,
          description,
        });

      if (error) throw error;

      setSupportForm({
        category: "question",
        subject: "",
        description: "",
      });

      setMessage("Chamado enviado com sucesso. Nossa equipe irá analisar sua solicitação.");
    } catch (error) {
      console.error("ERRO AO ENVIAR CHAMADO DE SUPORTE:", error);
      setMessage(error.message || "Não foi possível enviar seu chamado.");
    } finally {
      setSupportSubmitting(false);
    }
  }

  async function loadUserSupportTickets() {
    setUserSupportLoading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        setUserSupportTickets([]);
        return;
      }

      const { data, error } = await supabase
        .from("support_tickets")
        .select("id, category, subject, description, status, admin_response, created_at, updated_at, resolved_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setUserSupportTickets(data || []);
    } catch (error) {
      console.error("ERRO AO CARREGAR MEUS CHAMADOS:", error);
      setMessage(error.message || "Não foi possível carregar seus chamados.");
    } finally {
      setUserSupportLoading(false);
    }
  }

  async function loadAdminSupportTickets() {
    const admin = await checkAdminStatus();
    if (!admin) {
      setMessage("Acesso restrito.");
      return;
    }

    setAdminSupportLoading(true);
    setMessage("");

    try {
      const { data: ticketRows, error: ticketError } = await supabase
        .from("support_tickets")
        .select("*")
        .order("created_at", { ascending: false });

      if (ticketError) throw ticketError;

      const tickets = ticketRows || [];
      const userIds = [...new Set(tickets.map((ticket) => ticket.user_id).filter(Boolean))];

      let profiles = [];
      if (userIds.length) {
        const { data: profileRows, error: profilesError } = await supabase
          .from("profiles")
          .select("id, name, birth_date")
          .in("id", userIds);

        if (profilesError) throw profilesError;
        profiles = profileRows || [];
      }

      const profileMap = new Map(profiles.map((profile) => [profile.id, profile]));

      setAdminSupportTickets(
        tickets.map((ticket) => ({
          ...ticket,
          user: profileMap.get(ticket.user_id) || null,
        }))
      );
    } catch (error) {
      console.error("ERRO AO CARREGAR SUPORTE ADMINISTRATIVO:", error);
      setMessage(error.message || "Não foi possível carregar os chamados de suporte.");
    } finally {
      setAdminSupportLoading(false);
    }
  }

  async function handleAdminSupportUpdate(ticketId, status) {
    if (!ticketId) return;

    const response = adminSupportResponse.trim();

    if (status === "answered" && !response) {
      setMessage("Escreva uma resposta antes de marcar o chamado como respondido.");
      return;
    }

    setAdminSupportActionLoading(true);
    setMessage("");

    try {
      const payload = {
        status,
        admin_response: response || null,
        resolved_at: status === "resolved" ? new Date().toISOString() : null,
      };

      const { error } = await supabase
        .from("support_tickets")
        .update(payload)
        .eq("id", ticketId);

      if (error) throw error;

      setAdminSupportSelected(null);
      setAdminSupportResponse("");
      setMessage(
        status === "resolved"
          ? "Chamado marcado como resolvido."
          : status === "answered"
            ? "Resposta enviada ao usuário."
            : "Chamado atualizado."
      );

      await loadAdminSupportTickets();
      await loadAdminStats();
    } catch (error) {
      console.error("ERRO AO ATUALIZAR CHAMADO DE SUPORTE:", error);
      setMessage(error.message || "Não foi possível atualizar o chamado.");
    } finally {
      setAdminSupportActionLoading(false);
    }
  }

  async function openAdminSupport() {
    const admin = await checkAdminStatus();
    if (!admin) {
      setMessage("Acesso restrito.");
      return;
    }

    setAdminSupportSelected(null);
    setAdminSupportResponse("");
    setScreen("adminSupport");
    await loadAdminSupportTickets();
  }

  async function loadProfile(userId) {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    if (error) {
      console.error(
        "ERRO AO CARREGAR PERFIL:",
        error
      );

      setScreen("profile");
      return;
    }

    setProfileDisplayName(data.name || "");
    setProfileOriginalName(data.name || "");
    setProfileBirthDate(data.birth_date || "");
    setProfileNameChangedAt(data.name_changed_at || null);
    setReadReceiptsEnabled(data.read_receipts_enabled !== false);
    setIsProfileHidden(data.is_hidden === true);
    setIntimateContentPreference(data.intimate_content_preference || "confirm");

    setProfileForm({
      city: "",
      bio: data.bio || "",
      gender: data.gender || "",
      sexuality: data.sexuality || "",
      position: data.position || "",
      availability: data.availability || "",
      profession: data.profession || "",
      education: data.education || "",
      intention: Array.isArray(data.intention) ? data.intention : [],
      habits: Array.isArray(data.habits) ? data.habits : [],
      hobbies: Array.isArray(data.hobbies) ? data.hobbies : [],
      personality: Array.isArray(data.personality) ? data.personality : [],
      relationship: Array.isArray(data.relationship) ? data.relationship : [],
      interests: Array.isArray(data.interests) ? data.interests : [],
      languages: Array.isArray(data.languages) ? data.languages : [],
      instagram_username: data.instagram_username || "",
    });

    const hasLocation =
      data.latitude !== null &&
      data.latitude !== undefined &&
      data.longitude !== null &&
      data.longitude !== undefined;

    setLocationSaved(hasLocation);

    setUserLocation({
      latitude: data.latitude || null,
      longitude: data.longitude || null,
    });

    const loadedPhotos = await loadPhotos(userId);
    const hasPhoto = Array.isArray(loadedPhotos) && loadedPhotos.length > 0;
    const hasMainProfileData = Boolean(
      data.name && data.birth_date && data.gender && data.sexuality &&
      data.position && data.availability && data.education &&
      Array.isArray(data.intention) && data.intention.length > 0
    );

    // O cadastro é curto. Os demais dados são preenchidos depois, no próprio perfil.
    setProfileOnboarding(false);
    setProfileEditMode(false);
    setScreen("profile");

    if (hasMainProfileData && hasPhoto && hasLocation) {
      await loadNearbyProfiles(
        data.latitude,
        data.longitude
      );
    }
  }

  async function loadPhotos(userId) {
    const { data, error } = await supabase
      .from("profile_photos")
      .select("*")
      .eq("user_id", userId)
      .order("is_primary", {
        ascending: false,
      })
      .order("created_at", {
        ascending: true,
      });

    if (error) {
      console.error(
        "ERRO AO CARREGAR FOTOS:",
        error
      );

      return;
    }

    const photosWithUrl =
      (data || []).map((photo) => {
        const { data: publicData } =
          supabase.storage
            .from("profile-photos")
            .getPublicUrl(
              photo.storage_path
            );

        return {
          ...photo,
          publicUrl:
            publicData.publicUrl,
        };
      });

    setPhotos(photosWithUrl);
    return photosWithUrl;
  }

  useEffect(() => {
    if (currentUserId && screen === "profile") loadFollowData(currentUserId);
  }, [currentUserId, screen]);

  useEffect(() => {
    if (currentUserId && screen === "profile" && !profileEditMode) loadOwnProfilePosts();
  }, [currentUserId, screen, profileEditMode]);

  async function loadFollowData(profileId) {
    if (!profileId) return;
    try {
      const { data, error } = await supabase
        .from("moon_follows")
        .select("follower_id, following_id")
        .or(`follower_id.eq.${profileId},following_id.eq.${profileId}`);
      if (error) throw error;
      const rows = data || [];
      setFollowCounts((current) => ({
        ...current,
        [profileId]: {
          followers: rows.filter((row) => row.following_id === profileId).length,
          following: rows.filter((row) => row.follower_id === profileId).length,
        },
      }));
      if (currentUserId && currentUserId !== profileId) {
        setFollowStates((current) => ({
          ...current,
          [profileId]: rows.some((row) => row.follower_id === currentUserId && row.following_id === profileId),
        }));
        setFollowsMeStates((current) => ({
          ...current,
          [profileId]: rows.some((row) => row.follower_id === profileId && row.following_id === currentUserId),
        }));
      }
    } catch (error) {
      console.error("ERRO AO CARREGAR SEGUIDORES DA MOON:", error);
    }
  }

  async function toggleFollowProfile(profile) {
    if (!currentUserId || !profile?.id || profile.id === currentUserId || followActionLoading) return;
    setFollowActionLoading(true);
    const wasFollowing = Boolean(followStates[profile.id]);
    setFollowStates((current) => ({ ...current, [profile.id]: !wasFollowing }));
    setFollowCounts((current) => {
      const existing = current[profile.id] || { followers: 0, following: 0 };
      return { ...current, [profile.id]: { ...existing, followers: Math.max(0, existing.followers + (wasFollowing ? -1 : 1)) } };
    });
    try {
      if (wasFollowing) {
        const { error } = await supabase.from("moon_follows").delete()
          .eq("follower_id", currentUserId).eq("following_id", profile.id);
        if (error) throw error;
      } else {
        const { data: insertedFollow, error } = await supabase.from("moon_follows").insert({
          follower_id: currentUserId, following_id: profile.id,
        }).select("follower_id, following_id").maybeSingle();
        if (error && error.code !== "23505") throw error;

        // Notifica o perfil seguido, sem duplicar notificações em tentativas repetidas.
        if (!error && insertedFollow?.following_id) {
          const actorName = (profileDisplayName || "Alguém").trim();
          const { data: followNotification, error: notificationError } = await supabase
            .from("notifications")
            .insert({
              user_id: profile.id,
              actor_id: currentUserId,
              type: "follow",
              title: `${actorName} começou a seguir você`,
              body: `${actorName} começou a acompanhar seu perfil na MOON.`,
              is_read: false,
            })
            .select("id")
            .maybeSingle();
          if (notificationError) {
            console.error("ERRO AO CRIAR NOTIFICAÇÃO DE NOVO SEGUIDOR:", notificationError);
          } else if (followNotification?.id) {
            // A função Edge precisa reconhecer o evento follow para enviar push externo.
            await triggerMoonPush("follow", followNotification.id);
          }
        }
      }
      await loadFollowData(profile.id);
      await loadFollowData(currentUserId);
      showToast({
        title: wasFollowing ? "VOCÊ DEIXOU DE SEGUIR" : "VOCÊ ESTÁ SEGUINDO",
        body: wasFollowing ? `Você deixou de seguir ${profile.name || "este perfil"}.` : `Agora você acompanha as novidades de ${profile.name || "este perfil"}.`,
      });
    } catch (error) {
      console.error("ERRO AO ATUALIZAR SEGUIDOR:", error);
      setFollowStates((current) => ({ ...current, [profile.id]: wasFollowing }));
      setMessage(error?.message || "Não foi possível atualizar o seguimento. Confira se a migração SQL do Bloco 3 foi aplicada.");
      await loadFollowData(profile.id);
    } finally {
      setFollowActionLoading(false);
    }
  }

  async function openFollowList(profile, listType) {
    if (!profile?.id || !["followers", "following"].includes(listType)) return;
    setFollowListOpen({ profile, listType });
    setFollowListUsers([]);
    setFollowListError("");
    setFollowListLoading(true);
    try {
      const column = listType === "followers" ? "following_id" : "follower_id";
      const otherColumn = listType === "followers" ? "follower_id" : "following_id";
      const { data, error } = await supabase.from("moon_follows")
        .select("follower_id, following_id, created_at")
        .eq(column, profile.id).order("created_at", { ascending: false }).limit(200);
      if (error) throw error;
      const ids = [...new Set((data || []).map((row) => row[otherColumn]).filter(Boolean))];
      if (!ids.length) return;
      const { data: profiles, error: profilesError } = await supabase.from("profiles")
        .select("id, name, city, bio").in("id", ids);
      if (profilesError) throw profilesError;
      const byId = new Map((profiles || []).map((item) => [item.id, item]));
      setFollowListUsers(ids.map((id) => byId.get(id)).filter(Boolean));
    } catch (error) {
      console.error("ERRO AO CARREGAR LISTA DE SEGUIDORES:", error);
      setFollowListError(error?.message || "Não foi possível carregar esta lista.");
    } finally {
      setFollowListLoading(false);
    }
  }

  useEffect(() => {
    if (!currentUserId || !Array.isArray(nearbyProfiles) || nearbyProfiles.length === 0) return;
    let cancelled = false;
    (async () => {
      try {
        const { data, error } = await supabase.from("moon_follows")
          .select("follower_id, following_id")
          .or(`follower_id.eq.${currentUserId},following_id.eq.${currentUserId}`);
        if (error) throw error;
        if (cancelled) return;
        const rows = data || [];
        const ids = nearbyProfiles.map((profile) => profile.id).filter(Boolean);
        setFollowStates((current) => {
          const next = { ...current };
          ids.forEach((id) => { next[id] = rows.some((row) => row.follower_id === currentUserId && row.following_id === id); });
          return next;
        });
        setFollowsMeStates((current) => {
          const next = { ...current };
          ids.forEach((id) => { next[id] = rows.some((row) => row.follower_id === id && row.following_id === currentUserId); });
          return next;
        });
        setFollowCounts((current) => {
          const next = { ...current };
          ids.forEach((id) => {
            const existing = next[id] || { followers: 0, following: 0 };
            next[id] = { ...existing, followers: Math.max(existing.followers || 0, rows.filter((row) => row.following_id === id).length) };
          });
          return next;
        });
      } catch (error) {
        console.error("ERRO AO SINCRONIZAR SEGUIDORES DO DISCOVERY:", error);
      }
    })();
    return () => { cancelled = true; };
  }, [currentUserId, nearbyProfiles]);

  async function openOwnProfilePost(post) {
    if (!post?.id) return;
    setOwnProfilePostSelected({ ...post, socialLoading: true, likesCount: 0, likedByMe: false, comments: [] });
    try {
      const [likesResult, commentsResult] = await Promise.all([
        supabase.from("moon_post_likes").select("post_id, user_id").eq("post_id", post.id),
        supabase.from("moon_post_comments").select("id, post_id, user_id, content, created_at").eq("post_id", post.id).order("created_at", { ascending: true }),
      ]);
      if (likesResult.error) throw likesResult.error;
      if (commentsResult.error) throw commentsResult.error;
      const likes = likesResult.data || [];
      const comments = commentsResult.data || [];
      const authorIds = [...new Set(comments.map((comment) => comment.user_id).filter(Boolean))];
      let authorMap = new Map();
      if (authorIds.length) {
        const { data: authors, error: authorsError } = await supabase.from("profiles").select("id, name").in("id", authorIds);
        if (authorsError) throw authorsError;
        authorMap = new Map((authors || []).map((author) => [author.id, author]));
      }
      setOwnProfilePostSelected({
        ...post,
        socialLoading: false,
        likesCount: likes.length,
        likedByMe: likes.some((like) => like.user_id === currentUserId),
        comments: comments.map((comment) => ({ ...comment, author: authorMap.get(comment.user_id) || { id: comment.user_id, name: "Perfil MOON" } })),
      });
    } catch (error) {
      console.error("ERRO AO CARREGAR INTERAÇÕES DA PUBLICAÇÃO:", error);
      setOwnProfilePostSelected((current) => current?.id === post.id ? { ...current, socialLoading: false, socialError: "Não foi possível carregar curtidas e comentários." } : current);
    }
  }

  async function toggleOwnProfilePostLike() {
    const post = ownProfilePostSelected;
    if (!currentUserId || !post?.id || post.socialLoading || moonPostLikeLoading[post.id]) return;
    const wasLiked = Boolean(post.likedByMe);
    setMoonPostLikeLoading((current) => ({ ...current, [post.id]: true }));
    setOwnProfilePostSelected((current) => current?.id === post.id ? { ...current, likedByMe: !wasLiked, likesCount: Math.max(0, (current.likesCount || 0) + (wasLiked ? -1 : 1)) } : current);
    try {
      if (wasLiked) {
        const { error } = await supabase.from("moon_post_likes").delete().eq("post_id", post.id).eq("user_id", currentUserId);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("moon_post_likes").insert({ post_id: post.id, user_id: currentUserId });
        if (error) throw error;
      }
      setOwnProfilePosts((current) => current.map((item) => item.id === post.id ? { ...item, likedByMe: !wasLiked, likesCount: Math.max(0, (item.likesCount || 0) + (wasLiked ? -1 : 1)) } : item));
    } catch (error) {
      console.error("ERRO AO CURTIR PUBLICAÇÃO DO PERFIL:", error);
      setMessage(error?.message || "Não foi possível registrar a curtida.");
      await openOwnProfilePost(post);
    } finally {
      setMoonPostLikeLoading((current) => ({ ...current, [post.id]: false }));
    }
  }

  async function createMoonCommentNotification(post, content, commentId) {
    const recipientId = post?.user_id;
    if (!recipientId || !currentUserId || recipientId === currentUserId) return;

    const actorName = (profileDisplayName || "Alguém").trim();
    const preview = String(content || "").trim().slice(0, 110);
    try {
      const { error } = await supabase.from("notifications").insert({
        user_id: recipientId,
        actor_id: currentUserId,
        type: "comment",
        title: `${actorName} comentou na sua publicação`,
        body: preview ? `“${preview}${String(content || "").trim().length > 110 ? "…" : ""}”` : "Você recebeu um novo comentário.",
        is_read: false,
      });
      if (error) throw error;

      // O push depende de a função send-push reconhecer o evento "comment".
      if (commentId) await triggerMoonPush("comment", commentId);
    } catch (error) {
      // A falha na notificação não deve desfazer um comentário já publicado.
      console.error("ERRO AO CRIAR NOTIFICAÇÃO DE COMENTÁRIO:", error);
    }
  }

  async function submitOwnProfilePostComment() {
    const post = ownProfilePostSelected;
    const content = (post?.id && moonPostCommentDrafts[post.id] || "").trim();
    if (!currentUserId || !post?.id || !content || moonPostCommentLoading[post.id]) return;
    setMoonPostCommentLoading((current) => ({ ...current, [post.id]: true }));
    try {
      const { data: insertedComment, error } = await supabase.from("moon_post_comments")
        .insert({ post_id: post.id, user_id: currentUserId, content })
        .select("id")
        .single();
      if (error) throw error;
      await createMoonCommentNotification(post, content, insertedComment?.id);
      setMoonPostCommentDrafts((current) => ({ ...current, [post.id]: "" }));
      await openOwnProfilePost(post);
    } catch (error) {
      console.error("ERRO AO COMENTAR PUBLICAÇÃO DO PERFIL:", error);
      setMessage(error?.message || "Não foi possível enviar o comentário.");
    } finally {
      setMoonPostCommentLoading((current) => ({ ...current, [post.id]: false }));
    }
  }

  async function deleteOwnProfilePostComment(comment) {
    const post = ownProfilePostSelected;
    if (!post?.id || !comment?.id || !currentUserId) return;
    if (comment.user_id !== currentUserId && post.user_id !== currentUserId) return;
    if (ownProfileCommentDeleting[comment.id]) return;
    if (!window.confirm("Deseja excluir este comentário?")) return;
    setOwnProfileCommentDeleting((current) => ({ ...current, [comment.id]: true }));
    try {
      const { data, error } = await supabase.from("moon_post_comments")
        .delete().eq("id", comment.id).eq("post_id", post.id).select("id");
      if (error) throw error;
      if (!data?.length) throw new Error("Não foi possível excluir. Verifique as permissões no Supabase.");
      setOwnProfilePostSelected((current) => current?.id === post.id
        ? { ...current, comments: (current.comments || []).filter((item) => item.id !== comment.id) }
        : current);
      setMoonFeedPosts((current) => current.map((item) => item.id === post.id
        ? { ...item, comments: (item.comments || []).filter((entry) => entry.id !== comment.id), comments_count: Math.max(0, (item.comments_count || 0) - 1) }
        : item));
    } catch (error) {
      console.error("ERRO AO EXCLUIR COMENTÁRIO:", error);
      showToast({ title: "NÃO FOI POSSÍVEL EXCLUIR", body: error?.message || "Tente novamente." });
    } finally {
      setOwnProfileCommentDeleting((current) => ({ ...current, [comment.id]: false }));
    }
  }

  async function loadOwnProfilePosts() {
    if (!currentUserId) return;
    setOwnProfilePostsLoading(true);
    setOwnProfilePostsError("");
    try {
      const { data, error } = await supabase
        .from("moon_posts")
        .select("id, user_id, content, image_url, created_at")
        .eq("user_id", currentUserId)
        .order("created_at", { ascending: false })
        .limit(100);
      if (error) throw error;
      setOwnProfilePosts(data || []);
    } catch (error) {
      console.error("ERRO AO CARREGAR PUBLICAÇÕES DO PERFIL:", error);
      setOwnProfilePostsError(error?.message || "Não foi possível carregar suas publicações.");
      setOwnProfilePosts([]);
    } finally {
      setOwnProfilePostsLoading(false);
    }
  }

  const MOON_STORY_EXPERIENCES = {
    none: { label: 'Story comum', description: 'Compartilhe um momento sem interação adicional.' },
    sintonia: { label: 'Sintonia', description: 'Responda e descubra afinidades em comum.' },
    desafio: { label: 'Desafio a Dois', description: 'Lance uma escolha, pergunta ou desafio para quem assistir.' },
    bilhete: { label: 'Bilhete Secreto', description: 'Receba mensagens curtas de forma reservada.' },
  };

  async function loadMoonStories() {
    if (!currentUserId) return;
    setMoonStoriesLoading(true);
    try {
      const { data: storyRows, error } = await supabase
        .from('moon_stories')
        .select('id, user_id, media_url, media_type, caption, audience, allowed_user_ids, created_at, expires_at, duration_seconds, trim_start, trim_end, interaction_type, interaction_config, music_track_id, music_title, music_artist, music_cover_url')
        .gt('expires_at', new Date().toISOString())
        .order('created_at', { ascending: false })
        .limit(250);
      if (error) throw error;
      const rows = storyRows || [];
      if (!rows.length) { setMoonStories([]); setMoonStorySeenIds([]); return; }
      const { data: seenRows, error: seenError } = await supabase.from('moon_story_views').select('story_id').eq('viewer_id', currentUserId);
      if (seenError) console.warn('Não foi possível carregar os Stories já vistos:', seenError);
      setMoonStorySeenIds((seenRows || []).map((row) => row.story_id));
      const authorIds = [...new Set(rows.map((row) => row.user_id).filter(Boolean))];
      const [{ data: profileRows, error: profileError }, { data: photoRows, error: photoError }] = await Promise.all([
        supabase.from('profiles').select('id, name').in('id', authorIds),
        supabase.from('profile_photos').select('user_id, storage_path, is_primary, created_at').in('user_id', authorIds).order('is_primary', { ascending: false }).order('created_at', { ascending: true }),
      ]);
      if (profileError) throw profileError;
      if (photoError) throw photoError;
      const photoMap = new Map();
      (photoRows || []).forEach((photo) => {
        if (photoMap.has(photo.user_id)) return;
        const { data } = supabase.storage.from('profile-photos').getPublicUrl(photo.storage_path);
        photoMap.set(photo.user_id, data?.publicUrl || '');
      });
      const profileMap = new Map((profileRows || []).map((profile) => [profile.id, profile]));
      const storiesWithMedia = await Promise.all(rows.map(async (story) => {
        const signedLifetime = Math.min(60 * 60 * 24, Math.max(60, Math.floor((new Date(story.expires_at).getTime() - Date.now()) / 1000)));
        const { data: signedData, error: signedError } = await supabase.storage.from('moon-story-media').createSignedUrl(story.media_url, signedLifetime);
        if (signedError) console.warn('Não foi possível assinar a mídia de um Story:', signedError);
        return {
          ...story,
          media_storage_path: story.media_url,
          media_url: signedData?.signedUrl || '',
          author: profileMap.get(story.user_id) || { id: story.user_id, name: 'Perfil MOON' },
          authorPhoto: photoMap.get(story.user_id) || '',
        };
      }));
      setMoonStories(storiesWithMedia.filter((story) => story.media_url).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()));
    } catch (error) {
      console.error('ERRO AO CARREGAR CONEXÕES MOON:', error);
      setMoonStoryFeedback(error?.message || 'Não foi possível carregar os Stories. Confira a configuração do Bloco 5 no Supabase.');
    } finally {
      setMoonStoriesLoading(false);
    }
  }

  async function loadMoonStoryConnections() {
    if (!currentUserId) return;
    try {
      const { data, error } = await supabase.from('moon_follows').select('following_id').eq('follower_id', currentUserId);
      if (error) throw error;
      const ids = [...new Set((data || []).map((row) => row.following_id).filter((id) => id && id !== currentUserId))];
      if (!ids.length) { setMoonStoryConnections([]); return; }
      const { data: profilesData, error: profilesError } = await supabase.from('profiles').select('id, name').in('id', ids);
      if (profilesError) throw profilesError;
      setMoonStoryConnections(profilesData || []);
    } catch (error) {
      console.error('ERRO AO CARREGAR CONEXÕES PARA STORIES:', error);
      setMoonStoryConnections([]);
    }
  }

  async function startMoonStoryCamera() {
    if (moonStoryCameraLoading || moonStoryCameraStream) return;
    setMoonStoryCameraLoading(true);
    setMoonStoryCameraError('');
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('Este navegador não disponibiliza acesso à câmera. Use a galeria ou abra a MOON em um navegador atualizado com HTTPS.');
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } },
        audio: true,
      });
      setMoonStoryCameraStream(stream);
    } catch (error) {
      console.error('ERRO AO ABRIR CÂMERA DO STORY:', error);
      const denied = error?.name === 'NotAllowedError' || error?.name === 'PermissionDeniedError';
      const message = denied
        ? 'A câmera não foi autorizada. Libere a permissão nas configurações do navegador e tente novamente.'
        : (error?.message || 'Não foi possível abrir a câmera. Você ainda pode escolher uma foto ou vídeo da galeria.');
      setMoonStoryCameraError(message);
      showToast({ title: denied ? 'PERMISSÃO DA CÂMERA' : 'CÂMERA INDISPONÍVEL', body: message, duration: 5200 });
    } finally {
      setMoonStoryCameraLoading(false);
    }
  }

  function stopMoonStoryCamera() {
    clearMoonStoryRecordingTimers();
    if (moonStoryRecorderRef.current?.state === 'recording') {
      try { moonStoryRecorderRef.current.stop(); } catch {}
    }
    moonStoryRecordingActiveRef.current = false;
    setMoonStoryRecording(false);
    if (moonStoryCameraStream) moonStoryCameraStream.getTracks().forEach((track) => track.stop());
    setMoonStoryCameraStream(null);
    if (moonStoryCameraVideoRef.current) moonStoryCameraVideoRef.current.srcObject = null;
  }

  useEffect(() => {
    if (!moonStoryCameraStream) return;
    if (!moonStoryComposerOpen) {
      moonStoryCameraStream.getTracks().forEach((track) => track.stop());
      setMoonStoryCameraStream(null);
      return;
    }
    const video = moonStoryCameraVideoRef.current;
    if (!video) return;
    video.srcObject = moonStoryCameraStream;
    video.play().catch((error) => console.warn('Não foi possível iniciar a prévia da câmera:', error));
    return () => {
      if (video.srcObject === moonStoryCameraStream) video.srcObject = null;
    };
  }, [moonStoryComposerOpen, moonStoryCameraStream]);

  function clearMoonStoryRecordingTimers() {
    if (moonStoryHoldTimerRef.current) window.clearTimeout(moonStoryHoldTimerRef.current);
    if (moonStoryRecordingLimitRef.current) window.clearTimeout(moonStoryRecordingLimitRef.current);
    moonStoryHoldTimerRef.current = null;
    moonStoryRecordingLimitRef.current = null;
  }

  function startMoonStoryVideoRecording() {
    const stream = moonStoryCameraStream;
    if (!stream || moonStoryRecordingActiveRef.current) return;
    if (typeof MediaRecorder === 'undefined') {
      setMoonStoryCameraError('Este navegador não permite gravar vídeos diretamente. Você ainda pode escolher um vídeo da galeria.');
      return;
    }
    try {
      const mimeType = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4']
        .find((type) => MediaRecorder.isTypeSupported?.(type)) || '';
      const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
      moonStoryRecorderRef.current = recorder;
      moonStoryRecordingChunksRef.current = [];
      recorder.ondataavailable = (event) => {
        if (event.data?.size) moonStoryRecordingChunksRef.current.push(event.data);
      };
      recorder.onerror = () => {
        moonStoryRecordingActiveRef.current = false;
        setMoonStoryRecording(false);
        setMoonStoryCameraError('Não foi possível gravar o vídeo. Tente novamente ou escolha um vídeo da galeria.');
      };
      recorder.onstop = () => {
        const chunks = moonStoryRecordingChunksRef.current;
        const type = recorder.mimeType || chunks[0]?.type || 'video/webm';
        const blob = new Blob(chunks, { type });
        moonStoryRecordingChunksRef.current = [];
        moonStoryRecorderRef.current = null;
        moonStoryRecordingActiveRef.current = false;
        setMoonStoryRecording(false);
        clearMoonStoryRecordingTimers();
        if (blob.size) {
          const extension = type.includes('mp4') ? 'mp4' : 'webm';
          const videoFile = new File([blob], `moon-story-${Date.now()}.${extension}`, { type, lastModified: Date.now() });
          handleMoonStoryFile(videoFile);
          showToast({ title: 'VÍDEO CAPTURADO', body: 'Agora personalize seu Story antes de compartilhar.', duration: 3000 });
        }
      };
      recorder.start(250);
      moonStoryRecordingActiveRef.current = true;
      moonStoryRecordingStartedRef.current = Date.now();
      setMoonStoryRecording(true);
      setMoonStoryRecordingSeconds(0);
      const ticker = window.setInterval(() => {
        if (!moonStoryRecordingActiveRef.current) { window.clearInterval(ticker); return; }
        setMoonStoryRecordingSeconds(Math.min(15, (Date.now() - moonStoryRecordingStartedRef.current) / 1000));
      }, 100);
      moonStoryRecordingLimitRef.current = window.setTimeout(() => {
        if (moonStoryRecorderRef.current?.state === 'recording') moonStoryRecorderRef.current.stop();
        window.clearInterval(ticker);
      }, 15000);
      moonStoryRecorderRef.current.__moonTicker = ticker;
    } catch (error) {
      console.error('ERRO AO GRAVAR STORY:', error);
      setMoonStoryCameraError('Não foi possível iniciar a gravação neste navegador. Você pode escolher um vídeo da galeria.');
    }
  }

  function finishMoonStoryVideoRecording() {
    clearMoonStoryRecordingTimers();
    const recorder = moonStoryRecorderRef.current;
    if (recorder?.state === 'recording') {
      if (recorder.__moonTicker) window.clearInterval(recorder.__moonTicker);
      recorder.stop();
    }
  }

  function handleMoonStoryCapturePointerDown(event) {
    if (!moonStoryCameraStream || moonStoryRecordingActiveRef.current) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    clearMoonStoryRecordingTimers();
    moonStoryHoldTimerRef.current = window.setTimeout(() => {
      startMoonStoryVideoRecording();
    }, 180);
  }

  function handleMoonStoryCapturePointerCancel() {
    if (moonStoryHoldTimerRef.current) {
      window.clearTimeout(moonStoryHoldTimerRef.current);
      moonStoryHoldTimerRef.current = null;
    }
    if (moonStoryRecordingActiveRef.current) finishMoonStoryVideoRecording();
  }

  function handleMoonStoryCapturePointerUp() {
    if (moonStoryHoldTimerRef.current) {
      window.clearTimeout(moonStoryHoldTimerRef.current);
      moonStoryHoldTimerRef.current = null;
      if (!moonStoryRecordingActiveRef.current) captureMoonStoryPhoto();
      return;
    }
    if (moonStoryRecordingActiveRef.current) finishMoonStoryVideoRecording();
  }

  async function captureMoonStoryPhoto() {
    const video = moonStoryCameraVideoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) {
      showToast({ title: 'CÂMERA AINDA CARREGANDO', body: 'Aguarde um instante para capturar a foto.', duration: 2600 });
      return;
    }
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext('2d');
    if (!context) return;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((blob) => {
      if (!blob) {
        setMoonStoryCameraError('Não foi possível capturar a foto. Tente novamente.');
        return;
      }
      const photo = new File([blob], `moon-story-${Date.now()}.jpg`, { type: 'image/jpeg', lastModified: Date.now() });
      handleMoonStoryFile(photo);
      stopMoonStoryCamera();
      showToast({ title: 'FOTO CAPTURADA', body: 'Agora personalize seu Story antes de compartilhar.', duration: 3000 });
    }, 'image/jpeg', 0.92);
  }

  function openMoonStoryComposer() {
    resetMoonStoryComposer();
    loadMoonStoryConnections();
    setMoonStoryComposerOpen(true);
    showToast({ title: 'PERMITA O ACESSO À CÂMERA E AO MICROFONE', body: 'A MOON precisa da câmera para fotos e do microfone para gravar vídeos com áudio.', duration: 3600 });
    startMoonStoryCamera();
  }

  function resetMoonStoryComposer() {
    clearMoonStoryRecordingTimers();
    if (moonStoryRecorderRef.current?.state === 'recording') {
      try { moonStoryRecorderRef.current.stop(); } catch {}
    }
    moonStoryRecordingActiveRef.current = false;
    setMoonStoryRecording(false);
    if (moonStoryCameraStream) moonStoryCameraStream.getTracks().forEach((track) => track.stop());
    setMoonStoryCameraStream(null);
    setMoonStoryCameraError('');
    setMoonStoryCameraLoading(false);
    if (moonStoryCameraVideoRef.current) moonStoryCameraVideoRef.current.srcObject = null;
    if (moonStoryPreviewUrl) URL.revokeObjectURL(moonStoryPreviewUrl);
    setMoonStoryFile(null);
    setMoonStoryPreviewUrl('');
    setMoonStoryCaption('');
    setMoonStoryCaptionOpen(false);
    setMoonStoryAudience('all');
    setMoonStoryPrivateIds([]);
    setMoonStoryInteractionType('none');
    setMoonStoryInteractionPrompt('');
    setMoonStoryInteractionOptions(['', '']);
    setMoonStoryExperiencePosition({ x: 50, y: 50 });
    setMoonStoryExperienceDragging(false);
    setMoonStoryTrimStart(0);
    setMoonStoryTrimEnd(15);
    setMoonStoryVideoDuration(15);
    setMoonStoryFeedback('');
    setMoonStoryMusicOpen(false);
    setMoonStoryMusicQuery('');
    setMoonStoryMusicResults([]);
    setMoonStorySelectedMusic(null);
    setMoonStoryMusicError('');
  }

  async function searchMoonStoryMusic() {
    const term = moonStoryMusicQuery.trim();
    if (term.length < 2) { setMoonStoryMusicError('Digite pelo menos 2 caracteres para pesquisar.'); return; }
    setMoonStoryMusicLoading(true);
    setMoonStoryMusicError('');
    try {
      const { data, error } = await supabase.functions.invoke(`epidemic-search?term=${encodeURIComponent(term)}&limit=20`, { method: 'GET' });
      if (error) throw error;
      const tracks = Array.isArray(data?.tracks) ? data.tracks : [];
      setMoonStoryMusicResults(tracks);
      if (!tracks.length) setMoonStoryMusicError('Nenhuma música encontrada. Tente outro termo.');
    } catch (error) {
      console.error('ERRO AO PESQUISAR MÚSICAS PARA STORY:', error);
      setMoonStoryMusicError(error?.message || 'Não foi possível pesquisar músicas. Confira a Edge Function epidemic-search.');
      setMoonStoryMusicResults([]);
    } finally { setMoonStoryMusicLoading(false); }
  }

  function handleMoonStoryFile(file) {
    if (!file) return;
    stopMoonStoryCamera();
    if (!file.type?.startsWith('image/') && !file.type?.startsWith('video/')) {
      setMoonStoryFeedback('Escolha uma foto ou um vídeo.');
      return;
    }
    if (file.size > 80 * 1024 * 1024) {
      setMoonStoryFeedback('O arquivo deve ter no máximo 80 MB.');
      return;
    }
    if (moonStoryPreviewUrl) URL.revokeObjectURL(moonStoryPreviewUrl);
    const url = URL.createObjectURL(file);
    setMoonStoryFile(file);
    setMoonStoryPreviewUrl(url);
    setMoonStoryTrimStart(0);
    setMoonStoryTrimEnd(15);
    setMoonStoryVideoDuration(15);
    setMoonStoryFeedback('');
  }

  async function publishMoonStory() {
    if (!currentUserId || !moonStoryFile || moonStoryPublishing) return;
    if (moonStoryAudience === 'private' && !moonStoryPrivateIds.length) {
      setMoonStoryFeedback('Escolha pelo menos uma pessoa para o Círculo Privado.');
      return;
    }
    if (moonStoryInteractionType !== 'none' && !moonStoryInteractionPrompt.trim()) {
      setMoonStoryFeedback('Escreva a pergunta ou o desafio desta experiência.');
      return;
    }
    if (moonStoryInteractionType === 'desafio' && moonStoryInteractionOptions.filter((value) => value.trim()).length < 2) {
      setMoonStoryFeedback('Adicione pelo menos duas opções para o Desafio a Dois.');
      return;
    }
    setMoonStoryPublishing(true);
    setMoonStoryFeedback('');
    try {
      const extension = (moonStoryFile.name.split('.').pop() || (moonStoryFile.type.startsWith('video/') ? 'mp4' : 'jpg')).replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
      const storagePath = `${currentUserId}/${Date.now()}-${Math.random().toString(36).slice(2, 9)}.${extension}`;
      const { error: uploadError } = await supabase.storage.from('moon-story-media').upload(storagePath, moonStoryFile, { contentType: moonStoryFile.type, upsert: false, cacheControl: '3600' });
      if (uploadError) throw uploadError;
      const mediaUrl = storagePath;
      const isVideo = moonStoryFile.type.startsWith('video/');
      const duration = isVideo ? Math.max(1, Math.min(15, moonStoryTrimEnd - moonStoryTrimStart)) : 0;
      const interactionConfig = moonStoryInteractionType === 'none' ? null : {
        prompt: moonStoryInteractionPrompt.trim(),
        options: moonStoryInteractionType === 'desafio' ? moonStoryInteractionOptions.map((value) => value.trim()).filter(Boolean) : [],
        position: moonStoryExperiencePosition,
      };
      const { error: insertError } = await supabase.from('moon_stories').insert({
        user_id: currentUserId,
        media_url: mediaUrl,
        media_type: isVideo ? 'video' : 'image',
        caption: moonStoryCaption.trim() || null,
        audience: moonStoryAudience,
        allowed_user_ids: moonStoryAudience === 'private' ? moonStoryPrivateIds : [],
        duration_seconds: duration,
        trim_start: isVideo ? moonStoryTrimStart : 0,
        trim_end: isVideo ? moonStoryTrimEnd : 0,
        interaction_type: moonStoryInteractionType,
        interaction_config: interactionConfig,
        music_track_id: moonStorySelectedMusic?.id || null,
        music_title: moonStorySelectedMusic?.title || null,
        music_artist: moonStorySelectedMusic?.mainArtists?.filter(Boolean).join(', ') || null,
        music_cover_url: moonStorySelectedMusic?.images?.M || moonStorySelectedMusic?.images?.default || null,
      });
      if (insertError) throw insertError;
      setMoonStoryComposerOpen(false);
      resetMoonStoryComposer();
      await loadMoonStories();
      setMessage('Seu Story foi publicado e ficará disponível por 24 horas.');
    } catch (error) {
      console.error('ERRO AO PUBLICAR STORY EM CONEXÕES MOON:', error);
      setMoonStoryFeedback(error?.message || 'Não foi possível publicar o Story. Confira a tabela e o bucket de Stories no Supabase.');
    } finally {
      setMoonStoryPublishing(false);
    }
  }

  async function recordMoonStoryView(story) {
    if (!story?.id || !currentUserId) return;
    setMoonStorySeenIds((current) => current.includes(story.id) ? current : [...current, story.id]);
    try {
      await supabase.from('moon_story_views').upsert({ story_id: story.id, viewer_id: currentUserId }, { onConflict: 'story_id,viewer_id', ignoreDuplicates: true });
    } catch (error) {
      console.warn('Não foi possível registrar a visualização do Story:', error);
    }
  }

  async function openMoonStory(story) {
    if (!story?.id) return;
    setMoonStoryViewer(story);
    setMoonStoryViewerPaused(false);
    setMoonStoryMenuOpen(false);
    setMoonStoryResponse('');
    setMoonStoryChoice('');
    setMoonStoryInteractionActive(false);
    setMoonStoryProgress(0);
    setMoonStoryFeedback('');
    recordMoonStoryView(story);
    if (currentUserId && story.user_id !== currentUserId) {
      const { data, error } = await supabase.from('moon_story_likes').select('id').eq('story_id', story.id).eq('user_id', currentUserId).maybeSingle();
      if (!error) setMoonStoryLikedIds(ids => data ? (ids.includes(story.id) ? ids : [...ids, story.id]) : ids.filter(id => id !== story.id));
    }
  }

  function moveMoonStory(direction) {
    if (!moonStoryViewer) return;
    const groups = [];
    [...moonStories].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()).forEach((story) => {
      let group = groups.find((item) => item.user_id === story.user_id);
      if (!group) { group = { user_id: story.user_id, stories: [] }; groups.push(group); }
      group.stories.push(story);
    });
    groups.forEach((group) => group.stories.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()));
    const groupIndex = groups.findIndex((group) => group.user_id === moonStoryViewer.user_id);
    const currentGroup = groups[groupIndex];
    const storyIndex = currentGroup?.stories.findIndex((story) => story.id === moonStoryViewer.id) ?? -1;
    let next = currentGroup?.stories[storyIndex + direction];
    if (!next && direction > 0) {
      const nextGroup = groups[groupIndex + 1];
      next = nextGroup?.stories.find((story) => !moonStorySeenIds.includes(story.id)) || nextGroup?.stories[0];
    } else if (!next && direction < 0) {
      const previousGroup = groups[groupIndex - 1];
      next = previousGroup?.stories[previousGroup.stories.length - 1];
    }
    if (!next) {
      if (direction > 0) { setMoonStoryViewer(null); setMoonStoryViewerPaused(false); setMoonStoryInteractionActive(false); setMoonStoryProgress(0); setMoonStoryMenuOpen(false); }
      return;
    }
    setMoonStoryViewer(next);
    setMoonStoryViewerPaused(false);
    setMoonStoryMenuOpen(false);
    setMoonStoryResponse('');
    setMoonStoryChoice('');
    setMoonStoryInteractionActive(false);
    setMoonStoryProgress(0);
    setMoonStoryFeedback('');
    recordMoonStoryView(next);
  }

  async function deleteMoonStory(story) {
    if (!story?.id || story.user_id !== currentUserId) return;
    const confirmed = window.confirm('Apagar este Story? Ele será removido para todos e não poderá ser recuperado.');
    if (!confirmed) return;
    try {
      const { error } = await supabase.from('moon_stories').delete().eq('id', story.id).eq('user_id', currentUserId);
      if (error) throw error;
      if (story.media_storage_path) {
        const { error: storageError } = await supabase.storage.from('moon-story-media').remove([story.media_storage_path]);
        if (storageError) console.warn('O Story foi removido do banco, mas a mídia não pôde ser removida:', storageError);
      }
      setMoonStories((current) => current.filter((item) => item.id !== story.id));
      setMoonStorySeenIds((current) => current.filter((id) => id !== story.id));
      setMoonStoryViewer(null);
      setMoonStoryViewerPaused(false);
      setMoonStoryInteractionActive(false);
      setMoonStoryProgress(0);
      setMoonStoryMenuOpen(false);
      setMoonStoryFeedback('');
      showToast({ title: 'STORY APAGADO', body: 'A publicação foi removida com sucesso.' });
    } catch (error) {
      console.error('ERRO AO APAGAR STORY MOON:', error);
      setMoonStoryFeedback('');
      showToast({ title: 'NÃO FOI POSSÍVEL APAGAR', body: error?.message || 'Confira as permissões do Supabase e tente novamente.' });
      setMoonStoryMenuOpen(false);
    }
  }

  function toggleMoonStoryPlayback(event) {
    if (event) event.stopPropagation();
    const nextPaused = !moonStoryViewerPaused;
    const video = moonStoryVideoRef.current;
    if (video) {
      if (nextPaused) video.pause();
      else {
        if (Number(moonStoryViewer?.trim_end) > Number(moonStoryViewer?.trim_start) && video.currentTime >= Number(moonStoryViewer.trim_end)) {
          video.currentTime = Number(moonStoryViewer.trim_start || 0);
        }
        video.play().catch(() => {});
      }
    }
    setMoonStoryViewerPaused(nextPaused);
  }

  useEffect(() => {
    if (!moonStoryViewer || moonStoryViewerPaused || moonStoryInteractionActive || moonStoryViewer.media_type === 'video') return undefined;
    const startedAt = performance.now() - (Math.max(0, Math.min(100, moonStoryProgress)) / 100) * 5000;
    let frameId;
    const tick = (now) => {
      const progress = Math.min(100, ((now - startedAt) / 5000) * 100);
      setMoonStoryProgress(progress);
      if (progress >= 100) moveMoonStory(1);
      else frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [moonStoryViewer, moonStoryViewerPaused, moonStoryInteractionActive, moonStories, moonStorySeekRevision]);

  function seekMoonStory(value) {
    const progress = Math.max(0, Math.min(100, Number(value) || 0));
    setMoonStoryProgress(progress);
    setMoonStorySeekRevision((revision) => revision + 1);
    const video = moonStoryVideoRef.current;
    if (video && moonStoryViewer?.media_type === 'video') {
      const start = Math.max(0, Number(moonStoryViewer.trim_start) || 0);
      const endCandidate = Number(moonStoryViewer.trim_end);
      const end = endCandidate > start ? endCandidate : (video.duration || Number(moonStoryViewer.duration_seconds) || 15);
      video.currentTime = start + ((Math.max(1, end - start)) * progress / 100);
      if (!moonStoryViewerPaused) video.play().catch(() => {});
    }
  }

  async function submitMoonStoryInteraction() {
    const story = moonStoryViewer;
    if (!story?.id || !currentUserId || story.user_id === currentUserId || moonStoryInteractionSending) return;
    const type = story.interaction_type;
    if (!type || type === 'none') return;
    if (type === 'bilhete' && !moonStoryResponse.trim()) { setMoonStoryFeedback('Escreva seu bilhete antes de enviar.'); return; }
    if ((type === 'sintonia' || type === 'desafio') && !moonStoryChoice && !moonStoryResponse.trim()) { setMoonStoryFeedback('Escolha uma resposta para continuar.'); return; }
    setMoonStoryInteractionSending(true);
    setMoonStoryFeedback('');
    try {
      const { error } = await supabase.from('moon_story_interactions').insert({
        story_id: story.id,
        sender_id: currentUserId,
        interaction_type: type,
        response: type === 'bilhete' ? moonStoryResponse.trim() : (moonStoryResponse.trim() || moonStoryChoice),
        payload: { choice: moonStoryChoice || null, prompt: story.interaction_config?.prompt || null },
      });
      if (error) throw error;
      const author = story.author || { id: story.user_id, name: 'Perfil MOON' };
      const answer = type === 'bilhete' ? moonStoryResponse.trim() : (moonStoryResponse.trim() || moonStoryChoice);
      const experienceName = type === 'sintonia' ? 'Sintonia' : type === 'desafio' ? 'Desafio a Dois' : 'Bilhete Secreto';
      const { data: existingConversation, error: conversationError } = await supabase
        .from('conversations').select('*')
        .or(`and(user_one_id.eq.${currentUserId},user_two_id.eq.${story.user_id}),and(user_one_id.eq.${story.user_id},user_two_id.eq.${currentUserId})`)
        .maybeSingle();
      if (conversationError) throw conversationError;
      let conversation = existingConversation;
      if (!conversation) {
        const firstUserId = currentUserId < story.user_id ? currentUserId : story.user_id;
        const secondUserId = currentUserId < story.user_id ? story.user_id : currentUserId;
        const { data, error: createError } = await supabase.from('conversations')
          .insert({ user_one_id: firstUserId, user_two_id: secondUserId }).select().single();
        if (createError) throw createError;
        conversation = data;
      }
      const { data: insertedMessage, error: messageError } = await supabase.from('messages').insert({
        conversation_id: conversation.id,
        sender_id: currentUserId,
        content: answer,
        message_type: 'text',
        source_story_id: story.id,
        source_context: 'connection_reply',
      }).select('*').single();
      if (messageError) throw messageError;
      if (insertedMessage?.id) await triggerMoonPush('message', insertedMessage.id);
      if (chatTarget?.id === story.user_id && chatConversation?.id === conversation.id && insertedMessage?.id) {
        setChatMessages((current) => current.some((item) => item.id === insertedMessage.id) ? current : [...current, insertedMessage]);
      }
      await loadConversations();
      setMoonStoryFeedback('');
      setMoonStoryInteractionActive(false);
      setMoonStoryViewerPaused(false);
      if (moonStoryVideoRef.current) moonStoryVideoRef.current.play().catch(() => {});
      setMoonStoryResponse('');
      setMoonStoryChoice('');
      showToast({ title: 'RESPOSTA ENVIADA', body: 'Sua resposta foi enviada para a conversa.' });
    } catch (error) {
      console.error('ERRO AO ENVIAR INTERAÇÃO DO STORY:', error);
      setMoonStoryFeedback(error?.message || 'Não foi possível enviar sua resposta. Confira a configuração das interações no Supabase.');
    } finally {
      setMoonStoryInteractionSending(false);
    }
  }

  useEffect(() => {
    if (screen === 'inside' && currentUserId) {
      loadMoonStories();
      loadMoonStoryConnections();
    }
  }, [screen, currentUserId]);

  async function loadMoonFeed() {
    if (!currentUserId) return;
    setMoonFeedLoading(true);
    setMoonFeedError("");
    try {
      // O feed deve carregar publicações de quem o usuário segue e também as próprias,
      // sem depender de o usuário criar uma publicação para disparar o carregamento.
      const { data: followRows, error: followsError } = await supabase
        .from("moon_follows")
        .select("following_id")
        .eq("follower_id", currentUserId);
      if (followsError) throw followsError;
      const feedAuthorIds = [...new Set([
        currentUserId,
        ...(followRows || []).map((row) => row.following_id).filter(Boolean),
      ])];

      const { data: posts, error: postsError } = await supabase
        .from("moon_posts")
        .select("id, user_id, content, image_url, created_at")
        .in("user_id", feedAuthorIds)
        .order("created_at", { ascending: false })
        .limit(100);
      if (postsError) throw postsError;

      const authorIds = [...new Set((posts || []).map((post) => post.user_id).filter(Boolean))];
      let authors = [];
      let photos = [];
      let likes = [];
      let comments = [];
      const postIds = (posts || []).map((post) => post.id);

      if (authorIds.length) {
        const { data: profileRows, error: profileError } = await supabase
          .from("profiles")
          .select("id, name, city, bio, last_active_at")
          .in("id", authorIds);
        if (profileError) throw profileError;
        authors = profileRows || [];

        const { data: photoRows, error: photosError } = await supabase
          .from("profile_photos")
          .select("user_id, storage_path, is_primary, created_at")
          .in("user_id", authorIds)
          .order("is_primary", { ascending: false })
          .order("created_at", { ascending: true });
        if (photosError) throw photosError;
        photos = (photoRows || []).map((photo) => {
          const { data: publicData } = supabase.storage.from("profile-photos").getPublicUrl(photo.storage_path);
          return { ...photo, publicUrl: publicData?.publicUrl || "" };
        });
      }

      if (postIds.length) {
        const [{ data: likeRows, error: likesError }, { data: commentRows, error: commentsError }] = await Promise.all([
          supabase.from("moon_post_likes").select("post_id, user_id").in("post_id", postIds),
          supabase.from("moon_post_comments").select("id, post_id, user_id, content, created_at").in("post_id", postIds).order("created_at", { ascending: true }),
        ]);
        if (likesError) throw likesError;
        if (commentsError) throw commentsError;
        likes = likeRows || [];
        comments = commentRows || [];
      }

      const authorMap = new Map(authors.map((profile) => {
        const authorPhotos = photos.filter((photo) => photo.user_id === profile.id);
        return [profile.id, { ...profile, photoUrl: authorPhotos[0]?.publicUrl || "" }];
      }));
      const commentAuthorIds = [...new Set(comments.map((comment) => comment.user_id).filter(Boolean))];
      let commentAuthors = [];
      if (commentAuthorIds.length) {
        const { data: commentProfiles, error: commentProfilesError } = await supabase
          .from("profiles")
          .select("id, name")
          .in("id", commentAuthorIds);
        if (commentProfilesError) throw commentProfilesError;
        commentAuthors = commentProfiles || [];
      }
      const commentAuthorMap = new Map(commentAuthors.map((profile) => [profile.id, profile]));
      const commentsByPost = new Map();
      comments.forEach((comment) => {
        const entry = { ...comment, author: commentAuthorMap.get(comment.user_id) || { id: comment.user_id, name: "Perfil MOON" } };
        commentsByPost.set(comment.post_id, [...(commentsByPost.get(comment.post_id) || []), entry]);
      });
      const likesByPost = new Map();
      likes.forEach((like) => likesByPost.set(like.post_id, [...(likesByPost.get(like.post_id) || []), like]));
      setMoonFeedPosts((posts || []).map((post) => {
        const postLikes = likesByPost.get(post.id) || [];
        return {
          ...post,
          author: authorMap.get(post.user_id) || { id: post.user_id, name: "Perfil MOON", photoUrl: "" },
          likesCount: postLikes.length,
          likedByMe: postLikes.some((like) => like.user_id === currentUserId),
          comments: commentsByPost.get(post.id) || [],
        };
      }));
    } catch (error) {
      console.error("ERRO AO CARREGAR FEED MOON:", error);
      setMoonFeedError(error?.message || "Não foi possível carregar o feed. Confira se as tabelas sociais foram criadas no Supabase.");
      setMoonFeedPosts([]);
    } finally {
      setMoonFeedLoading(false);
    }
  }

  async function toggleMoonPostLike(post) {
    if (!currentUserId || !post?.id || moonPostLikeLoading[post.id]) return;
    const wasLiked = Boolean(post.likedByMe);
    setMoonPostLikeLoading((current) => ({ ...current, [post.id]: true }));
    setMoonFeedPosts((current) => current.map((item) => item.id === post.id
      ? { ...item, likedByMe: !wasLiked, likesCount: Math.max(0, (item.likesCount || 0) + (wasLiked ? -1 : 1)) }
      : item));
    try {
      if (wasLiked) {
        const { error } = await supabase.from("moon_post_likes").delete().eq("post_id", post.id).eq("user_id", currentUserId);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("moon_post_likes").insert({ post_id: post.id, user_id: currentUserId });
        if (error) throw error;
      }
    } catch (error) {
      console.error("ERRO AO CURTIR PUBLICAÇÃO:", error);
      setMessage(error?.message || "Não foi possível registrar a curtida. Confira a configuração do Supabase.");
      await loadMoonFeed();
    } finally {
      setMoonPostLikeLoading((current) => ({ ...current, [post.id]: false }));
    }
  }

  async function submitMoonPostComment(post) {
    const content = (moonPostCommentDrafts[post.id] || "").trim();
    if (!currentUserId || !post?.id || !content || moonPostCommentLoading[post.id]) return;
    setMoonPostCommentLoading((current) => ({ ...current, [post.id]: true }));
    try {
      const { data: insertedComment, error } = await supabase.from("moon_post_comments").insert({
        post_id: post.id,
        user_id: currentUserId,
        content,
      }).select("id").single();
      if (error) throw error;
      await createMoonCommentNotification(post, content, insertedComment?.id);
      setMoonPostCommentDrafts((current) => ({ ...current, [post.id]: "" }));
      setMoonPostCommentsOpen((current) => ({ ...current, [post.id]: true }));
      await loadMoonFeed();
    } catch (error) {
      console.error("ERRO AO COMENTAR PUBLICAÇÃO:", error);
      setMessage(error?.message || "Não foi possível enviar o comentário. Confira a configuração do Supabase.");
    } finally {
      setMoonPostCommentLoading((current) => ({ ...current, [post.id]: false }));
    }
  }

  async function deleteMoonPost(post) {
    if (!currentUserId || !post?.id || post.user_id !== currentUserId || moonPostDeleting[post.id]) {
      if (post?.user_id !== currentUserId) {
        showToast({ title: "AÇÃO NÃO PERMITIDA", body: "Você só pode excluir suas próprias publicações." });
      }
      return;
    }

    const confirmed = window.confirm("Tem certeza de que deseja excluir esta publicação? Essa ação não pode ser desfeita.");
    if (!confirmed) return;

    setMoonPostDeleting((current) => ({ ...current, [post.id]: true }));
    try {
      const { data: deletedRows, error } = await supabase
        .from("moon_posts")
        .delete()
        .eq("id", post.id)
        .eq("user_id", currentUserId)
        .select("id");

      if (error) throw error;
      if (!deletedRows?.length) {
        throw new Error("A publicação não foi excluída. Confira a política RLS do Supabase.");
      }

      setMoonFeedPosts((current) => current.filter((item) => item.id !== post.id));
      setOwnProfilePosts((current) => current.filter((item) => item.id !== post.id));
      setOwnProfilePostSelected((current) => current?.id === post.id ? null : current);

      // Remove a imagem apenas quando o URL aponta para o bucket esperado
      // e o caminho pertence à pasta do usuário autenticado.
      if (post.image_url) {
        const marker = "/storage/v1/object/public/moon-post-images/";
        const markerIndex = post.image_url.indexOf(marker);
        if (markerIndex !== -1) {
          const storagePath = decodeURIComponent(post.image_url.slice(markerIndex + marker.length).split(/[?#]/)[0]);
          if (storagePath.startsWith(`${currentUserId}/`)) {
            const { error: storageError } = await supabase.storage.from("moon-post-images").remove([storagePath]);
            if (storageError) console.warn("PUBLICAÇÃO EXCLUÍDA, MAS A IMAGEM NÃO FOI REMOVIDA DO STORAGE:", storageError);
          }
        }
      }

      showToast({ title: "PUBLICAÇÃO EXCLUÍDA", body: "Sua publicação foi removida da MOON." });
    } catch (error) {
      console.error("ERRO AO EXCLUIR PUBLICAÇÃO MOON:", error);
      showToast({ title: "NÃO FOI POSSÍVEL EXCLUIR", body: error?.message || "Tente novamente." });
    } finally {
      setMoonPostDeleting((current) => ({ ...current, [post.id]: false }));
    }
  }

  async function publishMoonPost() {
    const content = newMoonPost.trim();
    if (!currentUserId || (!content && !newMoonPostImage) || moonPostSubmitting) return;
    setMoonPostSubmitting(true);
    try {
      let imageUrl = null;
      if (newMoonPostImage) {
        if (!newMoonPostImage.type?.startsWith("image/")) throw new Error("Escolha um arquivo de imagem válido.");
        if (newMoonPostImage.size > 8 * 1024 * 1024) throw new Error("A foto deve ter no máximo 8 MB.");
        const extension = (newMoonPostImage.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
        const filePath = `${currentUserId}/${crypto.randomUUID()}.${extension}`;
        const { error: uploadError } = await supabase.storage.from("moon-post-images").upload(filePath, newMoonPostImage, {
          cacheControl: "3600", contentType: newMoonPostImage.type, upsert: false,
        });
        if (uploadError) throw uploadError;
        const { data: publicData } = supabase.storage.from("moon-post-images").getPublicUrl(filePath);
        imageUrl = publicData?.publicUrl || null;
        if (!imageUrl) throw new Error("Não foi possível obter o endereço da foto.");
      }
      const { error } = await supabase.from("moon_posts").insert({ user_id: currentUserId, content, image_url: imageUrl });
      if (error) throw error;
      setNewMoonPost("");
      setNewMoonPostImage(null);
      setNewMoonPostImagePreview("");
      showToast({ title: "PUBLICAÇÃO CRIADA", body: "Sua publicação já está na MOON." });
      await loadMoonFeed();
    } catch (error) {
      console.error("ERRO AO PUBLICAR NO FEED MOON:", error);
      setMessage(error?.message || "Não foi possível publicar. Confira a configuração das publicações e das fotos no Supabase.");
    } finally {
      setMoonPostSubmitting(false);
    }
  }

  useEffect(() => {
    // A área de descoberta (PERTO/FEED) é renderizada em screen="inside".
    // Carrega ao entrar no Feed, sem depender de publicar algo.
    if (screen === "inside" && discoveryTab === "feed" && currentUserId) loadMoonFeed();
  }, [screen, discoveryTab, currentUserId]);


  // Mantém o Feed atualizado quando o usuário retorna à aba e em intervalos regulares.
  useEffect(() => {
    if (screen !== "inside" || discoveryTab !== "feed" || !currentUserId) return;
    const refreshFeedWhenVisible = () => {
      if (document.visibilityState === "visible") loadMoonFeed();
    };
    const intervalId = window.setInterval(refreshFeedWhenVisible, 45000);
    document.addEventListener("visibilitychange", refreshFeedWhenVisible);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", refreshFeedWhenVisible);
    };
  }, [screen, discoveryTab, currentUserId]);

  // Sugestões do Feed: aparições periódicas, temporárias e estáveis (sem piscar a cada render).
  useEffect(() => {
    if (screen !== "inside" || discoveryTab !== "feed" || !currentUserId) {
      setShowFollowSuggestions(false);
      return;
    }
    let firstTimer = null;
    let hideTimer = null;
    let nextTimer = null;
    const startCycle = () => {
      setFollowSuggestionCycle((cycle) => cycle + 1);
      setShowFollowSuggestions(true);
      hideTimer = window.setTimeout(() => {
        setShowFollowSuggestions(false);
        nextTimer = window.setTimeout(startCycle, 165000);
      }, 35000);
    };
    firstTimer = window.setTimeout(startCycle, 20000);
    return () => {
      if (firstTimer) window.clearTimeout(firstTimer);
      if (hideTimer) window.clearTimeout(hideTimer);
      if (nextTimer) window.clearTimeout(nextTimer);
    };
  }, [screen, discoveryTab, currentUserId]);

  // Seleciona 2 ou 3 perfis reais e não seguidos a cada nova aparição.
  useEffect(() => {
    if (!followSuggestionCycle || !showFollowSuggestions) return;
    const eligible = (nearbyProfiles || []).filter((profile) =>
      profile?.id && profile.id !== currentUserId && !followStates[profile.id]
    );
    const shuffled = [...eligible].sort(() => Math.random() - 0.5);
    const count = Math.min(shuffled.length, shuffled.length > 2 && Math.random() > 0.5 ? 3 : 2);
    setFollowSuggestionProfileIds(shuffled.slice(0, count).map((profile) => profile.id));
  }, [followSuggestionCycle, showFollowSuggestions, nearbyProfiles, followStates, currentUserId]);

  async function openChatProfile(profile) {
    if (!profile?.id) {
      setMessage("Não foi possível abrir o perfil desta conversa.");
      return;
    }

    if (await isUserBlocked(profile.id)) {
      setMessage("ESTA CONTA ESTÁ INDISPONÍVEL");
      setSelectedProfile(null);
      setSelectedProfilePhotos([]);
      setShowSelectedProfileMenu(false);
      return;
    }

    setSelectedProfile(profile);
    setShowSelectedProfileMenu(false);
    setSelectedProfileLoading(true);
    setSelectedProfilePhotos([]);
    loadFollowData(profile.id);

    try {
      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", profile.id)
        .maybeSingle();

      if (profileError) throw profileError;
      if (profileData) {
        setSelectedProfile((current) => ({
          ...current,
          ...profileData,
        }));
      }

      const { data: photoData, error: photoError } = await supabase
        .from("profile_photos")
        .select("id, storage_path, is_primary, created_at")
        .eq("user_id", profile.id)
        .order("is_primary", { ascending: false })
        .order("created_at", { ascending: true });

      if (photoError) throw photoError;

      const photosWithUrl = (photoData || []).map((photo) => {
        const { data: publicData } = supabase.storage
          .from("profile-photos")
          .getPublicUrl(photo.storage_path);

        return {
          ...photo,
          publicUrl: publicData?.publicUrl || null,
        };
      });

      setSelectedProfilePhotos(photosWithUrl);

      const { data: { user: viewer } } = await supabase.auth.getUser();

      if (viewer?.id && viewer.id !== profile.id) {
        const { error: viewError } = await supabase.rpc("register_profile_view", {
          p_profile_id: profile.id,
        });

        if (viewError) {
          console.error("ERRO AO REGISTRAR VISUALIZAÇÃO DO PERFIL:", viewError);
        }
      }
    } catch (error) {
      console.error("ERRO AO ABRIR PERFIL DO CHAT:", error);
      setMessage(error.message || "Não foi possível carregar o perfil.");
    } finally {
      setSelectedProfileLoading(false);
    }
  }

  function getChatSuggestionStorageKey(conversationId) {
    if (!conversationId) return null;
    return `moon_chat_suggestion_stages_${conversationId}`;
  }

  function getConsumedChatSuggestionStages(conversationId) {
    const key = getChatSuggestionStorageKey(conversationId);
    if (!key) return [];

    try {
      const stored = window.localStorage.getItem(key);
      const parsed = stored ? JSON.parse(stored) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error("ERRO AO LER ESTÁGIOS DA CONVERSA:", error);
      return [];
    }
  }

  function markChatSuggestionStageAsShown(conversationId, stage) {
    const key = getChatSuggestionStorageKey(conversationId);
    if (!key || !stage) return;

    const currentStages = getConsumedChatSuggestionStages(conversationId);

    if (currentStages.includes(stage)) return;

    try {
      window.localStorage.setItem(
        key,
        JSON.stringify([...currentStages, stage])
      );
    } catch (error) {
      console.error("ERRO AO SALVAR ESTÁGIO DA CONVERSA:", error);
    }
  }

  useEffect(() => {
    if (
      !chatConnection ||
      !chatConversation?.id ||
      chatMessages.length !== 4 ||
      chatFollowUpSuggestion
    ) {
      return;
    }

    const consumedStages = getConsumedChatSuggestionStages(
      chatConversation.id
    );

    if (consumedStages.includes(4)) {
      return;
    }

    setChatFollowUpSuggestion({
      connection: chatConnection,
      question: getFollowUpForConnection(chatConnection),
    });
    markChatSuggestionStageAsShown(chatConversation.id, 4);
  }, [
    chatMessages.length,
    chatConnection,
    chatConversation?.id,
    chatFollowUpSuggestion,
  ]);

  useEffect(() => {
    if (
      !chatConnection ||
      !chatConversation?.id ||
      chatMessages.length !== 8 ||
      chatDeepSuggestion
    ) {
      return;
    }

    const consumedStages = getConsumedChatSuggestionStages(
      chatConversation.id
    );

    if (consumedStages.includes(8)) {
      return;
    }

    setChatDeepSuggestion({
      connection: chatConnection,
      question: getDeepFollowUpForConnection(chatConnection),
    });
    markChatSuggestionStageAsShown(chatConversation.id, 8);
  }, [
    chatMessages.length,
    chatConnection,
    chatConversation?.id,
    chatDeepSuggestion,
  ]);

  function getCommonConnections(profile) {
    if (!profile) return [];

    const connectionFields = [
      "intention",
      "habits",
      "hobbies",
      "personality",
      "relationship",
      "interests",
      "languages",
    ];

    const common = [];

    connectionFields.forEach((field) => {
      const currentValues = Array.isArray(profileForm[field])
        ? profileForm[field].filter(Boolean)
        : [];
      const profileValues = Array.isArray(profile[field])
        ? profile[field].filter(Boolean)
        : [];

      profileValues.forEach((value) => {
        if (currentValues.includes(value) && !common.includes(value)) {
          common.push(value);
        }
      });
    });

    return common;
  }

  function getFollowUpForConnection(connection) {
    const questions = {
      "Música": ["E qual música você colocaria para tocar agora?", "Qual música combina com o seu momento hoje?", "Tem alguma música que sempre melhora seu dia?"] ,
      "Viagens": ["Tem algum lugar que ainda está na sua lista de sonhos?", "Qual destino você gostaria de conhecer agora?", "Você prefere viajar para descansar ou viver uma aventura?"] ,
      "Praia": ["Você prefere praia para relaxar ou para curtir?", "Qual praia você voltaria sem pensar duas vezes?", "O que não pode faltar em um dia perfeito na praia?"] ,
      "Natureza": ["Você prefere uma trilha ou um lugar tranquilo para ficar?", "Qual lugar na natureza você gostaria de conhecer?", "Você curte mais montanha, praia ou cachoeira?"] ,
      "Games": ["Qual jogo você mais recomenda para alguém conhecer?", "Qual jogo você consegue jogar por horas?", "Você prefere jogar sozinho ou com amigos?"] ,
      "Filmes e séries": ["Tem algum filme ou série que você sempre reassiste?", "Qual série você indicaria sem medo de errar?", "Você é mais de filme ou série?"] ,
      "Gastronomia": ["Qual lugar você indicaria para comer bem?", "Qual comida você escolheria para um jantar especial?", "Qual restaurante você gostaria de conhecer?"] ,
      "Culinária": ["Qual prato você faria para impressionar alguém?", "O que você mais gosta de cozinhar?", "Qual receita você aprendeu e ficou orgulhoso?"] ,
      "Animais": ["Você é mais de cachorro, gato ou os dois?", "Qual animal você teria se pudesse escolher qualquer um?", "Você tem alguma história engraçada com um animal?"] ,
      "Festas": ["Qual é o seu tipo de rolê favorito?", "Você prefere festa grande ou rolê mais tranquilo?", "Qual foi um rolê que você lembra até hoje?"] ,
      "Fotografia": ["O que você mais gosta de fotografar?", "Você fotografa mais pessoas, lugares ou momentos?", "Qual foto sua você mais gosta?"] ,
      "Tecnologia": ["Qual tecnologia você acha que mudou mais sua rotina?", "Qual aplicativo você usa todos os dias?", "Tem alguma tecnologia que você gostaria de experimentar?"] ,
      "Cinema": ["Qual filme você indicaria para uma noite tranquila?", "Qual filme você gostaria de rever no cinema?", "Qual gênero de filme mais combina com você?"] ,
      "Moda": ["Você gosta de montar looks ou vai no básico?", "Qual peça você mais gosta de usar?", "Seu estilo muda dependendo do lugar?"] ,
      "Negócios": ["Você tem algum projeto ou ideia que gostaria de tirar do papel?", "Você gosta mais de criar ou executar ideias?", "Qual negócio você teria vontade de abrir?"] ,
      "Finanças": ["Você é mais de guardar, investir ou aproveitar?", "Você gosta de planejar o dinheiro ou prefere ir vivendo?", "Tem algum objetivo financeiro que você está buscando?"] ,
      "Espiritualidade": ["O que costuma deixar seu dia mais leve?", "O que te ajuda a manter a cabeça tranquila?", "Existe algum hábito que te traz paz?"] ,
      "Inglês": ["Você aprendeu inglês por estudo, viagem ou por conta própria?", "Você gosta de consumir conteúdo em inglês?", "Qual lugar você gostaria de conhecer para praticar inglês?"] ,
      "Espanhol": ["Você gostaria de conhecer algum país de língua espanhola?", "Você aprendeu espanhol por estudo ou por interesse?", "Qual país da América Latina você teria vontade de conhecer?"] ,
      "Francês": ["Qual lugar da França você gostaria de conhecer?", "Você curte a cultura francesa?", "Você teria vontade de aprender francês?"] ,
      "Italiano": ["Você teria vontade de conhecer a Itália?", "Qual cidade italiana você gostaria de conhecer?", "Você gosta mais de comida, cultura ou paisagens da Itália?"] ,
      "Alemão": ["Você gostaria de conhecer algum lugar onde se fala alemão?", "Você teria vontade de aprender alemão?", "Qual cidade da Alemanha você gostaria de conhecer?"] ,
      "Libras": ["Como você conheceu a Libras?", "Você usa Libras no dia a dia?", "O que despertou seu interesse por Libras?"] ,
      "Relacionamento": ["O que faz uma conexão valer a pena para você?", "O que você mais valoriza quando conhece alguém?", "Para você, o que deixa uma relação leve?"] ,
      "Conhecer": ["O que mais chamou sua atenção no MOON?", "O que você gostaria de encontrar por aqui?", "Que tipo de pessoa costuma despertar sua curiosidade?"] ,
      "Casual": ["Qual seria um rolê perfeito para sair da rotina?", "Você prefere algo planejado ou espontâneo?", "O que torna um encontro casual divertido para você?"] ,
      "Amizade": ["O que faz você querer manter alguém por perto?", "O que você mais valoriza em uma amizade?", "Você é do tipo que faz amizade rápido?"] ,
      "Conversar": ["Qual assunto sempre consegue prender sua atenção?", "Sobre o que você poderia conversar por horas?", "Que assunto faz você esquecer da hora?"] ,
      "Ainda não sei": ["O que faria uma conversa aqui ficar realmente boa?", "O que você espera descobrir por aqui?", "Você prefere deixar as coisas acontecerem naturalmente?"] ,
    };

    const options = questions[connection];
    if (!options) return `E o que mais você curte em ${connection}?`;
    return options[Math.floor(Math.random() * options.length)];
  }

  function getDeepFollowUpForConnection(connection) {
    const questions = {
      "Música": ["Se vocês pudessem ir juntos a um show, quem você escolheria ver?", "Qual música você colocaria para marcar um momento especial?", "Qual artista você gostaria de descobrir junto com alguém?"] ,
      "Viagens": ["Qual viagem você faria de novo sem pensar duas vezes?", "Que destino teria tudo a ver com vocês dois?", "Se pudesse embarcar amanhã, para onde iria?"] ,
      "Praia": ["Qual seria o seu dia perfeito na praia com alguém?", "Você escolheria nascer do sol ou pôr do sol na praia?", "Qual praia seria perfeita para um rolê a dois?"] ,
      "Natureza": ["Qual lugar você gostaria de conhecer acompanhado?", "Você toparia uma aventura na natureza com alguém?", "Qual seria o passeio perfeito ao ar livre?"] ,
      "Games": ["Qual jogo você gostaria de jogar com alguém?", "Você ensinaria seu jogo favorito para alguém?", "Qual seria o jogo perfeito para uma noite juntos?"] ,
      "Filmes e séries": ["Qual filme você assistiria com alguém numa noite perfeita?", "Que série vocês poderiam começar juntos?", "Qual filme diz muito sobre o seu gosto?"] ,
      "Gastronomia": ["Qual experiência gastronômica você gostaria de viver com alguém?", "Qual lugar seria perfeito para um jantar a dois?", "Você escolheria um restaurante novo ou seu lugar favorito?"] ,
      "Culinária": ["Qual prato você gostaria de preparar junto com alguém?", "Você toparia cozinhar em dupla? O que fariam?", "Qual receita seria divertida de fazer juntos?"] ,
      "Animais": ["Você toparia um rolê que envolvesse animais?", "Qual passeio com animais você gostaria de fazer?", "Você teria um pet junto com alguém?"] ,
      "Festas": ["Qual seria o rolê perfeito para vocês dois?", "Vocês seriam os primeiros a chegar ou os últimos a sair?", "Qual tipo de festa combinaria com vocês?"] ,
      "Fotografia": ["Que lugar você gostaria de fotografar acompanhado?", "Você curtiria fazer um passeio só para fotografar juntos?", "Que momento você gostaria de registrar com alguém?"] ,
      "Tecnologia": ["Que tecnologia você gostaria de experimentar com alguém?", "Qual gadget você gostaria de testar junto?", "Que novidade tecnológica mais te deixa curioso?"] ,
      "Cinema": ["Qual filme seria perfeito para assistir juntos?", "Qual sessão de cinema você escolheria para um encontro?", "Você escolheria filme conhecido ou uma descoberta nova?"] ,
      "Moda": ["Você curtiria montar um look para um encontro?", "Você pediria opinião de alguém para escolher uma roupa?", "Qual seria o estilo de um encontro perfeito para você?"] ,
      "Negócios": ["Você gostaria de construir algum projeto com alguém?", "Que ideia você adoraria tirar do papel acompanhado?", "Você trabalharia bem em dupla com alguém que combina com você?"] ,
      "Finanças": ["Qual seria uma experiência que você gostaria de viver com alguém?", "Você gosta de planejar uma viagem ou experiência juntos?", "Qual sonho você gostaria de realizar acompanhado?"] ,
      "Espiritualidade": ["O que você gostaria de compartilhar com alguém que te faz bem?", "Que hábito de paz você gostaria de viver acompanhado?", "O que torna uma conexão especial para você?"] ,
      "Inglês": ["Qual lugar você gostaria de conhecer para praticar inglês?", "Você toparia uma viagem para praticar inglês juntos?", "Que filme ou série em inglês vocês poderiam assistir juntos?"] ,
      "Espanhol": ["Qual país você conheceria acompanhado?", "Você faria uma viagem pela América Latina com alguém?", "Qual cidade de língua espanhola seria um bom destino a dois?"] ,
      "Francês": ["Que lugar você gostaria de conhecer na França?", "Você toparia uma viagem para praticar francês?", "Qual experiência francesa você gostaria de viver?"] ,
      "Italiano": ["Qual seria o seu roteiro ideal pela Itália?", "Qual cidade italiana seria perfeita para conhecer acompanhado?", "Você faria uma viagem gastronômica pela Itália?"] ,
      "Alemão": ["Qual lugar de língua alemã você gostaria de conhecer?", "Você faria uma viagem pela Alemanha acompanhado?", "Qual cidade alemã despertaria sua curiosidade?"] ,
      "Libras": ["Que experiência você gostaria de compartilhar usando Libras?", "Você gostaria de aprender mais Libras junto com alguém?", "Que situação seria legal vivenciar usando Libras?"] ,
      "Relacionamento": ["O que você gostaria de construir com alguém que combina com você?", "O que faz você sentir que existe uma conexão de verdade?", "Que tipo de relação faria sentido para você hoje?"] ,
      "Conhecer": ["O que faria você querer continuar conhecendo alguém?", "O que precisa acontecer para uma conversa virar vontade de se encontrar?", "Que detalhe faz você querer conhecer alguém melhor?"] ,
      "Casual": ["Qual seria um encontro leve e sem roteiro para você?", "Que tipo de encontro espontâneo você toparia?", "O que faria um encontro casual ficar inesquecível?"] ,
      "Amizade": ["Que tipo de amizade você gostaria de encontrar aqui?", "Qual rolê você faria com um novo amigo?", "O que faz uma amizade sair do superficial?"] ,
      "Conversar": ["Que assunto você poderia conversar por horas com alguém?", "Qual conversa você gostaria de ter hoje?", "O que faz você querer continuar uma conversa?"] ,
      "Ainda não sei": ["O que faria você perceber que vale a pena continuar essa conversa?", "Você prefere descobrir a conexão aos poucos?", "O que faria você querer conhecer alguém pessoalmente?"] ,
    };

    const options = questions[connection];
    if (!options) return `O que você gostaria de viver relacionado a ${connection}?`;
    return options[Math.floor(Math.random() * options.length)];
  }

  function getIcebreakerForConnection(connection) {
    const questions = {
      "Música": ["Qual música você não cansa de ouvir?", "Que música você colocaria para começar uma conversa?", "Qual artista você sempre acaba ouvindo?"] ,
      "Viagens": ["Qual lugar você mais gostou de conhecer?", "Qual destino está no topo da sua lista?", "Qual viagem mais marcou você?"] ,
      "Praia": ["Qual é a sua praia favorita?", "Você tem uma praia que considera especial?", "Praia para relaxar ou para curtir?"] ,
      "Natureza": ["Qual lugar na natureza você gostaria de conhecer?", "Você prefere trilha, cachoeira ou praia?", "Qual lugar ao ar livre você mais gosta?"] ,
      "Games": ["Qual jogo você mais gosta de jogar?", "Qual jogo você indicaria para alguém?", "Qual game sempre te prende?"] ,
      "Filmes e séries": ["Qual filme ou série você recomenda?", "Qual série você terminou e amou?", "Qual filme você sempre indica?"] ,
      "Gastronomia": ["Qual comida você escolheria para um jantar perfeito?", "Qual comida você nunca enjoa?", "Qual lugar você mais gosta de comer?"] ,
      "Culinária": ["Você gosta de cozinhar? O que faz de melhor?", "Qual prato você sabe fazer muito bem?", "Você cozinha mais por hobby ou necessidade?"] ,
      "Animais": ["Você tem algum animal de estimação?", "Você é mais de cachorro ou gato?", "Qual animal você gostaria de ter?"] ,
      "Festas": ["Você é mais de festa ou de um rolê tranquilo?", "Qual é o seu tipo de festa favorito?", "Você curte sair ou prefere um rolê mais reservado?"] ,
      "Fotografia": ["Você gosta de fotografar o quê?", "O que mais chama sua atenção para fotografar?", "Você gosta mais de foto de pessoas ou lugares?"] ,
      "Tecnologia": ["Qual tecnologia você não vive sem?", "Qual aplicativo você mais usa?", "Você curte testar novidades tecnológicas?"] ,
      "Cinema": ["Qual filme você viu recentemente e gostou?", "Qual filme você poderia rever várias vezes?", "Qual gênero você mais gosta no cinema?"] ,
      "Moda": ["Você curte moda ou escolhe mais pelo conforto?", "Como você definiria seu estilo?", "Tem alguma peça que você sempre usa?"] ,
      "Negócios": ["Você gosta de conversar sobre negócios e ideias?", "Você tem alguma ideia de negócio?", "Você se imagina empreendendo algum dia?"] ,
      "Finanças": ["Você curte falar sobre dinheiro e investimentos?", "Você gosta de planejar suas finanças?", "Você é mais de guardar ou aproveitar?"] ,
      "Espiritualidade": ["O que traz paz para você?", "Você tem algum hábito que te ajuda a desacelerar?", "O que costuma deixar seu dia melhor?"] ,
      "Inglês": ["Você costuma usar inglês no dia a dia?", "Você gosta de consumir coisas em inglês?", "Como você começou a aprender inglês?"] ,
      "Espanhol": ["Você fala espanhol ou está aprendendo?", "Você gosta de ouvir espanhol?", "Qual país de língua espanhola você gostaria de conhecer?"] ,
      "Francês": ["Você gosta da cultura francesa?", "Você teria vontade de conhecer a França?", "Você já estudou francês?"] ,
      "Italiano": ["Você fala italiano ou tem vontade de aprender?", "Você teria vontade de conhecer a Itália?", "Você gosta da cultura italiana?"] ,
      "Alemão": ["Você fala alemão ou está aprendendo?", "Você teria vontade de conhecer a Alemanha?", "O que mais te chama atenção na cultura alemã?"] ,
      "Libras": ["Você já teve contato com Libras?", "O que despertou seu interesse por Libras?", "Você gostaria de aprender mais Libras?"] ,
      "Relacionamento": ["O que você procura conhecer por aqui?", "O que você mais valoriza em uma conexão?", "O que faz você se interessar por alguém?"] ,
      "Conhecer": ["O que fez você entrar no MOON?", "O que você espera encontrar por aqui?", "O que te fez querer conhecer pessoas novas?"] ,
      "Casual": ["O que você gosta de fazer quando quer sair da rotina?", "Qual seria um rolê espontâneo perfeito?", "O que costuma te tirar da rotina?"] ,
      "Amizade": ["O que você valoriza em uma amizade?", "O que faz você confiar em alguém?", "Você costuma fazer amizade rápido?"] ,
      "Conversar": ["Sobre o que você poderia conversar por horas?", "Qual assunto nunca fica chato para você?", "Que tipo de conversa prende sua atenção?"] ,
      "Ainda não sei": ["O que você espera encontrar por aqui?", "O que você gostaria de descobrir no MOON?", "Você prefere deixar a conexão acontecer naturalmente?"] ,
    };

    const options = questions[connection];
    if (!options) return `Vi que vocês também têm interesse em ${connection}. Quer conversar sobre isso?`;
    return options[Math.floor(Math.random() * options.length)];
  }

  async function openProfileDetails(profile) {
    if (!profile?.id) return;

    if (await isUserBlocked(profile.id)) {
      setMessage("ESTA CONTA ESTÁ INDISPONÍVEL");
      setSelectedProfile(null);
      setSelectedProfilePhotos([]);
      setShowSelectedProfileMenu(false);
      return;
    }

    // O perfil já vem completo da descoberta/mapa. Abrimos imediatamente,
    // enquanto carregamos apenas as fotos adicionais.
    setSelectedProfile(profile);
    setShowSelectedProfileMenu(false);
    setSelectedProfilePhotos([]);
    setSelectedProfileLoading(false);
    loadFollowData(profile.id);

      const { data: { user: viewer } } = await supabase.auth.getUser();

      if (viewer?.id && viewer.id !== profile.id) {
        const { error: viewError } = await supabase.rpc("register_profile_view", {
          p_profile_id: profile.id,
        });

        if (viewError) {
          console.error("ERRO AO REGISTRAR VISUALIZAÇÃO DO PERFIL:", viewError);
        }
      }

    try {
      // Carrega os dados completos do usuário separadamente, sem bloquear a abertura do modal.
      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", profile.id)
        .maybeSingle();

      if (profileError) {
        console.error("ERRO AO CARREGAR DADOS DO PERFIL:", profileError);
      }

      if (profileData) {
        setSelectedProfile((current) => ({
          ...current,
          ...profileData,
        }));
      }

      const { data: photoData, error: photoError } = await supabase
        .from("profile_photos")
        .select("id, storage_path, is_primary")
        .eq("user_id", profile.id)
        .order("is_primary", { ascending: false })
        .order("created_at", { ascending: true });

      if (photoError) {
        console.error("ERRO AO CARREGAR FOTOS DO PERFIL:", photoError);
        return;
      }

      const photosWithUrl = (photoData || []).map((photo) => {
        const { data: publicData } = supabase.storage
          .from("profile-photos")
          .getPublicUrl(photo.storage_path);

        return {
          ...photo,
          publicUrl: publicData?.publicUrl || null,
        };
      });

      setSelectedProfilePhotos(photosWithUrl);
    } catch (error) {
      console.error("ERRO AO CARREGAR PERFIL:", error);
    }
  }

  async function loadNearbyProfiles(
    latitude,
    longitude
  ) {
    const hasCenter =
      latitude !== null &&
      latitude !== undefined &&
      longitude !== null &&
      longitude !== undefined &&
      Number.isFinite(Number(latitude)) &&
      Number.isFinite(Number(longitude)) &&
      Number(latitude) >= -90 &&
      Number(latitude) <= 90 &&
      Number(longitude) >= -180 &&
      Number(longitude) <= 180;

    setDiscoveryLoading(true);

    try {
      if (!hasCenter) {
        throw new Error("Sua localização não está disponível. Atualize sua localização para ordenar os perfis por proximidade.");
      }
      const { data: { user } } = await supabase.auth.getUser();
      if (!user?.id) throw new Error("Usuário não encontrado.");

      const blockedIds = await getBlockedUserIds(user.id);

      // Usar a RPC existente como fonte principal, sem limitar a descoberta a um raio curto,
      // respeitando as regras de visibilidade já configuradas no Supabase.
      const { data: nearbyData, error: nearbyError } = await supabase.rpc(
        "get_nearby_profiles",
        {
          user_lat: Number(latitude),
          user_lng: Number(longitude),
          // 20.050 km cobre praticamente qualquer distância possível na superfície terrestre.
          max_distance_km: 20050,
        }
      );
      if (nearbyError) throw nearbyError;

      const now = Date.now();
      const visibleProfiles = (nearbyData || []).filter((profile) => {
        if (!profile?.id || profile.id === user.id) return false;
        if (blockedIds.has(profile.id) || profile.is_hidden === true) return false;

        const age = calculateAge(profile.birth_date);
        if (!Number.isInteger(age) || age < 18) return false;

        // Perfis sem last_active_at continuam elegíveis; quando há timestamp,
        // perfis inativos há mais de 48h ficam fora da descoberta.
        const lastActiveAt = profile.last_active_at
          ? new Date(profile.last_active_at).getTime()
          : null;
        if (lastActiveAt !== null && Number.isFinite(lastActiveAt)) {
          const inactiveForMs = now - lastActiveAt;
          if (inactiveForMs > 48 * 60 * 60 * 1000) return false;
          if (inactiveForMs < -24 * 60 * 60 * 1000) return false;
        }
        return true;
      });

      const visibleProfileIds = visibleProfiles.map((profile) => profile.id).filter(Boolean);

      // Busca somente boosts ativos e ainda válidos para priorizar perfis impulsionados.
      let activeBoostIds = new Set();
      if (visibleProfileIds.length > 0) {
        const nowIso = new Date().toISOString();
        const { data: activeBoosts, error: boostError } = await supabase
          .from("profile_boosts")
          .select("user_id, starts_at, expires_at, status")
          .in("user_id", visibleProfileIds)
          .eq("status", "active")
          .eq("active", true)
          .gt("expires_at", nowIso)
          .lte("starts_at", nowIso);

        if (boostError) {
          console.error("ERRO AO CARREGAR BOOSTS DA DISCOVERY:", boostError);
        } else {
            activeBoostIds = new Set((activeBoosts || []).map((boost) => boost.user_id).filter(Boolean));
        }
      }

      let profileDetailsMap = new Map();

      if (visibleProfileIds.length > 0) {
        const { data: profileDetails, error: profileDetailsError } = await supabase
          .from("profiles")
          .select("id, profession, education, intention, habits, hobbies, personality, relationship, interests, languages")
          .in("id", visibleProfileIds);

        if (profileDetailsError) {
          console.error("ERRO AO CARREGAR DETALHES DOS PERFIS DA DISCOVERY:", profileDetailsError);
        } else {
            profileDetailsMap = new Map((profileDetails || []).map((profile) => [profile.id, profile]));
        }
      }

      const enrichedVisibleProfiles = visibleProfiles
        .map((profile) => ({
          ...profile,
          ...(profileDetailsMap.get(profile.id) || {}),
          isBoosted: activeBoostIds.has(profile.id),
        }))
        .sort((a, b) => {
          // A ordem principal do Discovery é sempre da menor para a maior distância.
          const aDistance = Number.isFinite(Number(a.distance_km)) ? Number(a.distance_km) : Number.POSITIVE_INFINITY;
          const bDistance = Number.isFinite(Number(b.distance_km)) ? Number(b.distance_km) : Number.POSITIVE_INFINITY;
          return aDistance - bDistance;
        });

      const { data: advertisementData, error: advertisementError } = await supabase
        .from("advertisements")
        .select("id, company_name, title, description, image_url, destination_url, cta_text, display_frequency, starts_at, ends_at")
        .eq("is_active", true)
        .lte("starts_at", new Date().toISOString())
        .or(`ends_at.is.null,ends_at.gte.${new Date().toISOString()}`)
        .order("created_at", { ascending: true });

      if (advertisementError) {
        console.error("ERRO AO CARREGAR ANÚNCIOS DA DISCOVERY:", advertisementError);
        setActiveAdvertisements([]);
      } else {
        setActiveAdvertisements(advertisementData || []);
      }

      const profilesWithPhotos =
        await Promise.all(
          enrichedVisibleProfiles.map(
            async (profile) => {
              const {
                data: photoData,
                error: photoError,
              } = await supabase
                .from("profile_photos")
                .select(
                  "id, storage_path, is_primary"
                )
                .eq(
                  "user_id",
                  profile.id
                )
                .order(
                  "is_primary",
                  {
                    ascending: false,
                  }
                )
                .order(
                  "created_at",
                  {
                    ascending: true,
                  }
                );

              if (
                photoError ||
                !photoData ||
                photoData.length === 0
              ) {
                return {
                  ...profile,
                  photoUrl: null,
                };
              }

              const photoUrls = (photoData || []).map((photo) => {
                const { data: publicData } = supabase.storage
                  .from("profile-photos")
                  .getPublicUrl(photo.storage_path);
                return publicData?.publicUrl || null;
              }).filter(Boolean);

              return {
                ...profile,
                photoUrl: photoUrls[0] || null,
                photoUrls,
              };
            }
          )
        );

      setNearbyProfiles(
        profilesWithPhotos
      );

    } catch (error) {
      console.error(
        "ERRO AO CARREGAR DISCOVERY:",
        error
      );

      setMessage(
        error.message ||
        "Não foi possível carregar pessoas próximas."
      );
    } finally {
      setDiscoveryLoading(false);
    }
  }

  function calculateAge(
    birthDate
  ) {
    if (typeof birthDate !== "string" || !birthDate.trim()) return null;

    const datePart = birthDate.trim().slice(0, 10);
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(datePart);
    if (!match) return null;

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const birth = new Date(Date.UTC(year, month - 1, day));

    if (
      birth.getUTCFullYear() !== year ||
      birth.getUTCMonth() !== month - 1 ||
      birth.getUTCDate() !== day
    ) return null;

    const today = new Date();
    let age = today.getFullYear() - year;
    const monthNow = today.getMonth() + 1;
    const dayNow = today.getDate();
    if (monthNow < month || (monthNow === month && dayNow < day)) age--;

    if (age < 0 || age > 120) return null;
    return age;
  }

  function getOnlineStatus(
    lastActiveAt
  ) {
    if (!lastActiveAt) {
      return "OFFLINE";
    }

    const lastActive =
      new Date(
        lastActiveAt
      ).getTime();

    if (!Number.isFinite(lastActive)) {
      return "OFFLINE";
    }

    const now = statusClock;
    const difference =
      Math.max(0, now - lastActive);

    const minutes = Math.floor(
      difference / (1000 * 60)
    );

    if (minutes < 2) {
      return "ATIVO AGORA";
    }

    if (minutes < 60) {
      return `ONLINE HÁ ${minutes} ${minutes === 1 ? "MINUTO" : "MINUTOS"}`;
    }

    const hours = Math.floor(minutes / 60);

    if (hours < 24) {
      return `ONLINE HÁ ${hours} ${hours === 1 ? "HORA" : "HORAS"}`;
    }

    const days = Math.floor(hours / 24);

    return `ONLINE HÁ ${days} ${days === 1 ? "DIA" : "DIAS"}`;
  }

  // Proteção de captura para fotos de perfil e mídias temporárias.
  // A web não oferece uma API confiável para bloquear 100% screenshots/gravações.
  // Por isso, o MOON esconde imediatamente o conteúdo protegido quando a página
  // perde visibilidade ou foco e bloqueia as formas comuns de salvar/arrastar a mídia.
  useEffect(() => {
    const hideProtectedContent = () => setCaptureShieldActive(true);
    const showProtectedContent = () => {
      if (document.visibilityState === "visible") setCaptureShieldActive(false);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") hideProtectedContent();
      else showProtectedContent();
    };

    const handleBlur = () => hideProtectedContent();
    const handleFocus = () => showProtectedContent();

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("blur", handleBlur);
    window.addEventListener("focus", handleFocus);

    const handlePrintScreen = async (event) => {
      if (event.key !== "PrintScreen") return;
      if (!currentUserId) return;

      const targetProfile =
        screen === "chat"
          ? chatTarget
          : selectedProfile;

      if (!targetProfile?.id || targetProfile.id === currentUserId) return;

      const now = Date.now();
      if (now - screenshotNoticeCooldownRef.current < 5000) return;
      screenshotNoticeCooldownRef.current = now;

      const context = screen === "chat" ? "chat" : "profile";

      try {
        await supabase.rpc("notify_screenshot_capture", {
          p_target_user_id: targetProfile.id,
          p_context: context,
        });

        showToast({
          title: "CAPTURA REGISTRADA",
          body: "O outro usuário foi avisado sobre a captura.",
        });
      } catch (error) {
        console.error("ERRO AO REGISTRAR CAPTURA:", error);
      }
    };

    window.addEventListener("keydown", handlePrintScreen);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("blur", handleBlur);
      window.removeEventListener("focus", handleFocus);
      window.removeEventListener("keydown", handlePrintScreen);
    };
  }, [currentUserId, screen, chatTarget, selectedProfile]);

  const protectedMediaProps = {
    draggable: false,
    onContextMenu: (event) => event.preventDefault(),
    onDragStart: (event) => event.preventDefault(),
    onSelect: (event) => event.preventDefault(),
  };

  useEffect(() => {
    if (!currentUserId) return;

    let cancelled = false;
    let lastHeartbeatAt = 0;

    const updateLastActive = async (force = false) => {
      if (cancelled || document.visibilityState === "hidden") return;

      const now = Date.now();

      if (!force && now - lastHeartbeatAt < 15000) return;

      lastHeartbeatAt = now;
      const activeAt = new Date(now).toISOString();

      const { error } = await supabase
        .from("profiles")
        .update({
          is_active: true,
          last_active_at: activeAt,
        })
        .eq("id", currentUserId);

      if (error) {
        console.error("ERRO AO ATUALIZAR STATUS ATIVO:", error);
        return;
      }

      setStatusClock(now);
    };

    const handleUserActivity = () => {
      updateLastActive(false);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        updateLastActive(true);
      }
    };

    const handleWindowFocus = () => {
      updateLastActive(true);
    };

    updateLastActive(true);

    const heartbeatInterval = window.setInterval(() => {
      updateLastActive(true);
    }, 20000);

    const clockInterval = window.setInterval(() => {
      setStatusClock(Date.now());
    }, 5000);

    window.addEventListener("pointerdown", handleUserActivity, { passive: true });
    window.addEventListener("keydown", handleUserActivity);
    window.addEventListener("touchstart", handleUserActivity, { passive: true });
    window.addEventListener("focus", handleWindowFocus);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      cancelled = true;
      window.clearInterval(heartbeatInterval);
      window.clearInterval(clockInterval);
      window.removeEventListener("pointerdown", handleUserActivity);
      window.removeEventListener("keydown", handleUserActivity);
      window.removeEventListener("touchstart", handleUserActivity);
      window.removeEventListener("focus", handleWindowFocus);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [currentUserId]);

  useEffect(() => {
    if (!currentUserId || screen !== "inside") return;

    let cancelled = false;

    const refreshVisibleProfileStatuses = async () => {
      try {
        const profileIds = Array.from(
          new Set([
            ...nearbyProfiles,
            ...likedProfiles,
            ...matchedProfiles,
            ...conversations.map((conversation) => conversation.profile).filter(Boolean),
            selectedProfile,
          ].map((profile) => profile?.id).filter(Boolean))
        );

        if (!profileIds.length) return;

        const { data, error } = await supabase
          .from("profiles")
          .select("id, last_active_at")
          .in("id", profileIds);

        if (error) {
          console.error("ERRO AO ATUALIZAR STATUS DOS PERFIS:", error);
          return;
        }

        if (cancelled || !data?.length) return;

        const statusMap = new Map(
          data.map((profile) => [profile.id, profile.last_active_at])
        );

        const mergeStatus = (profile) => {
          if (!profile?.id || !statusMap.has(profile.id)) return profile;
          return {
            ...profile,
            last_active_at: statusMap.get(profile.id),
          };
        };

        setNearbyProfiles((current) => current.map(mergeStatus));
        setLikedProfiles((current) => current.map(mergeStatus));
        setMatchedProfiles((current) => current.map(mergeStatus));
        setConversations((current) =>
          current.map((conversation) =>
            conversation.profile
              ? { ...conversation, profile: mergeStatus(conversation.profile) }
              : conversation
          )
        );
        setSelectedProfile((current) => mergeStatus(current));
        setStatusClock(Date.now());
      } catch (error) {
        console.error("ERRO AO ATUALIZAR STATUS DOS PERFIS:", error);
      }
    };

    refreshVisibleProfileStatuses();
    const statusRefreshInterval = window.setInterval(
      refreshVisibleProfileStatuses,
      15000
    );

    return () => {
      cancelled = true;
      window.clearInterval(statusRefreshInterval);
    };
  }, [currentUserId, screen, nearbyProfiles.length, likedProfiles.length, matchedProfiles.length, conversations.length, selectedProfile?.id]);

  useEffect(() => {
    if (!currentUserId) return;

    const channel = supabase
      .channel(`moon-profile-status-${currentUserId}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "profiles",
        },
        (payload) => {
          const updatedProfile = payload.new;

          if (!updatedProfile?.id) return;

          setNearbyProfiles((current) =>
            current.map((profile) =>
              profile.id === updatedProfile.id
                ? { ...profile, ...updatedProfile }
                : profile
            )
          );

          setConversations((current) =>
            current.map((conversation) =>
              conversation.profile?.id === updatedProfile.id
                ? {
                    ...conversation,
                    profile: {
                      ...conversation.profile,
                      ...updatedProfile,
                    },
                  }
                : conversation
            )
          );

          setLikedProfiles((current) =>
            current.map((profile) =>
              profile.id === updatedProfile.id
                ? { ...profile, ...updatedProfile }
                : profile
            )
          );

          setMatchedProfiles((current) =>
            current.map((profile) =>
              profile.id === updatedProfile.id
                ? { ...profile, ...updatedProfile }
                : profile
            )
          );

          setViewedProfiles((current) =>
            current.map((profile) =>
              profile.id === updatedProfile.id
                ? { ...profile, ...updatedProfile }
                : profile
            )
          );

          setSelectedProfile((current) =>
            current?.id === updatedProfile.id
              ? { ...current, ...updatedProfile }
              : current
          );
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [currentUserId]);

  useEffect(() => {
    if (
      !currentUserId ||
      screen !== "inside" ||
      userLocation.latitude === null ||
      userLocation.longitude === null
    ) {
      return;
    }

    const refreshDiscoveryStatuses = window.setInterval(() => {
      if (document.visibilityState !== "hidden") {
        loadNearbyProfiles(
          userLocation.latitude,
          userLocation.longitude
        );
      }
    }, 60000);

    return () => {
      window.clearInterval(refreshDiscoveryStatuses);
    };
  }, [
    currentUserId,
    screen,
    userLocation.latitude,
    userLocation.longitude,
  ]);

  function formatDistance(
    distance
  ) {
    if (
      distance === null ||
      distance === undefined
    ) {
      return "";
    }

    if (distance < 1) {
      return `${Math.round(
        distance * 1000
      )} m`;
    }

    if (distance < 10) {
      return `${distance.toFixed(
        1
      )} km`;
    }

    return `${Math.round(
      distance
    )} km`;
  }

  function handleChange(event) {
    const {
      name,
      value,
      type,
      checked,
    } = event.target;

    setForm({
      ...form,
      [name]:
        type === "checkbox"
          ? checked
          : name === "name"
            ? value.slice(0, 8)
            : value,
    });

    setMessage("");
  }

  function handleLoginChange(
    event
  ) {
    const {
      name,
      value,
    } = event.target;

    setLoginForm({
      ...loginForm,
      [name]: value,
    });

    setMessage("");
  }

  function handleProfileChange(
    event
  ) {
    const {
      name,
      value,
    } = event.target;

    setProfileForm({
      ...profileForm,
      [name]: value,
    });

    setMessage("");
  }

  function calculateMapDistanceKm(latitude1, longitude1, latitude2, longitude2) {
    const toRadians = (value) => (value * Math.PI) / 180;
    const earthRadiusKm = 6371;
    const deltaLatitude = toRadians(latitude2 - latitude1);
    const deltaLongitude = toRadians(longitude2 - longitude1);
    const a =
      Math.sin(deltaLatitude / 2) ** 2 +
      Math.cos(toRadians(latitude1)) *
        Math.cos(toRadians(latitude2)) *
        Math.sin(deltaLongitude / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return earthRadiusKm * c;
  }

  async function loadMapProfiles(latitude, longitude, radiusKm) {
    const centerLatitude = Number(latitude);
    const centerLongitude = Number(longitude);
    const searchRadiusKm = Number(radiusKm);

    if (
      !Number.isFinite(centerLatitude) ||
      !Number.isFinite(centerLongitude) ||
      !Number.isFinite(searchRadiusKm)
    ) {
      setMapProfiles([]);
      return;
    }

    setMapProfilesLoading(true);

    try {
      const { data: { user: currentUser } } = await supabase.auth.getUser();
      const blockedIds = await getBlockedUserIds(currentUser?.id);

      let rpcProfiles = [];
      let rpcError = null;

      try {
        const rpcResult = await supabase.rpc(
          "get_nearby_profiles",
          {
            user_lat: centerLatitude,
            user_lng: centerLongitude,
            max_distance_km: searchRadiusKm,
          }
        );
        rpcProfiles = rpcResult.data || [];
        rpcError = rpcResult.error || null;
      } catch (error) {
        rpcError = error;
      }

      if (rpcError) {
        console.warn("RPC DO MAPA NÃO RETORNOU PERFIS. USANDO BUSCA DIRETA:", rpcError);
      }

      const normalizeProfile = (profile) => {
        const profileLatitude = Number(profile?.latitude);
        const profileLongitude = Number(profile?.longitude);

        if (
          !profile?.id ||
          !Number.isFinite(profileLatitude) ||
          !Number.isFinite(profileLongitude)
        ) {
          return null;
        }

        if (profile.id === currentUser?.id || blockedIds.has(profile.id) || profile.is_hidden === true) {
          return null;
        }

        const distanceKm = Number.isFinite(Number(profile.distance_km))
          ? Number(profile.distance_km)
          : calculateMapDistanceKm(
              centerLatitude,
              centerLongitude,
              profileLatitude,
              profileLongitude
            );

        if (!Number.isFinite(distanceKm) || distanceKm > searchRadiusKm) {
          return null;
        }

        return {
          ...profile,
          latitude: profileLatitude,
          longitude: profileLongitude,
          distance_km: distanceKm,
        };
      };

      let visibleProfiles = rpcProfiles
        .map(normalizeProfile)
        .filter(Boolean);

      // Se a RPC não trouxer ninguém, fazemos uma leitura direta dos perfis
      // com coordenadas. Isso evita que uma falha/versão antiga da RPC deixe
      // o mapa vazio mesmo existindo usuários localizados no banco.
      if (visibleProfiles.length === 0) {
        const { data: directProfiles, error: directProfilesError } = await supabase
          .from("profiles")
          .select("id, name, birth_date, gender, sexuality, position, availability, profession, education, intention, habits, hobbies, personality, relationship, interests, languages, latitude, longitude, is_hidden, last_active_at")
          .not("latitude", "is", null)
          .not("longitude", "is", null);

        if (directProfilesError) {
          throw directProfilesError;
        }

        visibleProfiles = (directProfiles || [])
          .map(normalizeProfile)
          .filter(Boolean);
      }

      visibleProfiles.sort((a, b) => a.distance_km - b.distance_km);
      setMapProfiles(visibleProfiles);
    } catch (error) {
      console.error("ERRO AO CARREGAR PERFIS DO MAPA:", error);
      setMapProfiles([]);
    } finally {
      setMapProfilesLoading(false);
    }
  }

  useEffect(() => {
    if (screen !== "map") return;

    const center = selectedMapPoint || (
      userLocation.latitude !== null && userLocation.longitude !== null
        ? { latitude: userLocation.latitude, longitude: userLocation.longitude }
        : null
    );

    if (!center) {
      setMapProfiles([]);
      return;
    }

    loadMapProfiles(center.latitude, center.longitude, mapRadius);
  }, [screen, selectedMapPoint, userLocation.latitude, userLocation.longitude, mapRadius]);

  async function handleMapProfileSelect(profile) {
    if (!profile?.id) return;

    if (await isUserBlocked(profile.id)) {
      setMessage("ESTA CONTA ESTÁ INDISPONÍVEL");
      setSelectedMapProfile(null);
      setSelectedMapProfileLoading(false);
      return;
    }

    setSelectedMapProfileLoading(true);
    setSelectedMapProfile({ ...profile, photoUrl: null });

    try {
      const { data: photoData, error: photoError } = await supabase
        .from("profile_photos")
        .select("storage_path, is_primary")
        .eq("user_id", profile.id)
        .order("is_primary", { ascending: false })
        .order("created_at", { ascending: true })
        .limit(1);

      if (photoError) throw photoError;

      let photoUrl = null;
      if (photoData && photoData.length > 0) {
        const { data: publicData } = supabase.storage
          .from("profile-photos")
          .getPublicUrl(photoData[0].storage_path);
        photoUrl = publicData?.publicUrl || null;
      }

      setSelectedMapProfile((current) =>
        current?.id === profile.id ? { ...current, photoUrl } : current
      );
    } catch (error) {
      console.error("ERRO AO CARREGAR FOTO DO PERFIL NO MAPA:", error);
    } finally {
      setSelectedMapProfileLoading(false);
    }
  }

  async function handleViewMapProfile(profile) {
    if (!profile?.id) return;

    setShowMapProfilesPanel(false);
    setSelectedMapProfile(null);
    setSelectedMapProfileLoading(true);
    setSelectedProfileFromMap(true);
    setScreen("inside");

    try {
      const { data: profileDetails } = await supabase
        .from("profiles")
        .select("birth_date")
        .eq("id", profile.id)
        .maybeSingle();

      await openProfileDetails({
        ...profile,
        ...(profileDetails || {}),
      });
    } finally {
      setSelectedMapProfileLoading(false);
    }
  }

  async function handleUseLocation() {
    setMessage("");
    setLocationLoading(true);

    if (!navigator.geolocation) {
      setMessage(
        "Seu navegador não suporta localização."
      );

      setLocationLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const {
            data: {
              user,
            },
          } =
            await supabase.auth.getUser();

          if (!user) {
            throw new Error(
              "Usuário não encontrado."
            );
          }

          const latitude =
            position.coords
              .latitude;

          const longitude =
            position.coords
              .longitude;

          const { error } =
            await supabase
              .from("profiles")
              .update({
                latitude,
                longitude,
                last_active_at:
                  new Date().toISOString(),
                updated_at:
                  new Date().toISOString(),
              })
              .eq(
                "id",
                user.id
              );

          if (error) {
            throw error;
          }

          setLocationSaved(
            true
          );

          setUserLocation({
            latitude,
            longitude,
          });

          await loadNearbyProfiles(
            latitude,
            longitude
          );

          showToast({
            title: "Localização atualizada",
            body: "Sua localização foi atualizada com sucesso.",
          });

        } catch (error) {
          console.error(
            "ERRO AO SALVAR LOCALIZAÇÃO:",
            error
          );

          setMessage(
            error.message ||
            "Não foi possível salvar sua localização."
          );
        } finally {
          setLocationLoading(
            false
          );
        }
      },

      (error) => {
        console.error(
          "ERRO DE GEOLOCALIZAÇÃO:",
          error
        );

        if (
          error.code === 1
        ) {
          setMessage(
            "Permita o acesso à localização para continuar."
          );
        } else if (
          error.code === 2
        ) {
          setMessage(
            "Não foi possível encontrar sua localização."
          );
        } else if (
          error.code === 3
        ) {
          setMessage(
            "A localização demorou muito para responder."
          );
        } else {
          setMessage(
            "Não foi possível obter sua localização."
          );
        }

        setLocationLoading(
          false
        );
      },

      {
        enableHighAccuracy:
          true,
        timeout: 15000,
        maximumAge:
          0,
      }
    );
  }

  function openFiltersPage() {
    setFilterDraftMinAge(minAge);
    setFilterDraftMaxAge(maxAge);
    setFilterDraftIdentity(identityFilter);
    setFilterDraftSexuality(sexualityFilter);
    setFilterDraftPosition(positionFilter);
    setFilterDraftAvailability(availabilityFilter);
    setMessage("");
    setScreen("filters");
  }

  function applyFilters() {
    setMinAge(filterDraftMinAge);
    setMaxAge(filterDraftMaxAge);
    setIdentityFilter(filterDraftIdentity);
    setSexualityFilter(filterDraftSexuality);
    setPositionFilter(filterDraftPosition);
    setAvailabilityFilter(filterDraftAvailability);
    setMessage("");
    setScreen("inside");
  }

  function cancelFilters() {
    setMinAge(18);
    setMaxAge(65);
    setIdentityFilter("");
    setSexualityFilter("");
    setPositionFilter("");
    setAvailabilityFilter("");
    setFilterDraftMinAge(18);
    setFilterDraftMaxAge(65);
    setFilterDraftIdentity("");
    setFilterDraftSexuality("");
    setFilterDraftPosition("");
    setFilterDraftAvailability("");
    setMessage("");
    setScreen("inside");
  }

  async function refreshDiscoveryFromTab() {
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
    try {
      let latitude = userLocation.latitude;
      let longitude = userLocation.longitude;
      if ((latitude == null || longitude == null) && currentUserId) {
        const { data, error } = await supabase.from("profiles").select("latitude, longitude").eq("id", currentUserId).maybeSingle();
        if (error) throw error;
        latitude = data?.latitude ?? null;
        longitude = data?.longitude ?? null;
        if (latitude != null && longitude != null) setUserLocation({ latitude: Number(latitude), longitude: Number(longitude) });
      }
      if (latitude == null || longitude == null) {
        throw new Error("Ative a localização para ordenar os perfis por proximidade.");
      }
      await loadNearbyProfiles(Number(latitude), Number(longitude));
      window.scrollTo({ top: 0, behavior: "smooth" });
      showToast({ title: "DISCOVERY ATUALIZADO", body: "Os perfis foram reorganizados por proximidade.", duration: 2200 });
    } catch (error) {
      console.error("ERRO AO ATUALIZAR DISCOVERY PELA NAVEGAÇÃO:", error);
      setMessage(error?.message || "Não foi possível atualizar o Discovery.");
    }
  }

  async function refreshDiscovery() {
    setMessage("");

    if (
      userLocation.latitude ===
        null ||
      userLocation.longitude ===
        null
    ) {
      setMessage(
        "Sua localização ainda não foi encontrada."
      );

      return;
    }

    await loadNearbyProfiles(
      userLocation.latitude,
      userLocation.longitude
    );

    showToast({
      title: "Descoberta atualizada",
      body: "Os perfis próximos foram atualizados.",
    });
  }

  async function handleRefreshAll() {
    setMessage("");
    setLocationLoading(true);
    setDiscoveryLoading(true);

    const refreshWithoutGps = async (body) => {
      try {
        await loadNearbyProfiles(userLocation.latitude, userLocation.longitude);
        showToast({
          title: "Discovery atualizado",
          body: body || "Os perfis elegíveis foram atualizados. Você pode ativar a localização quando quiser.",
        });
      } catch (error) {
        setMessage(error?.message || "Não foi possível atualizar o Discovery.");
      } finally {
        setLocationLoading(false);
        setDiscoveryLoading(false);
      }
    };

    if (!navigator.geolocation) {
      await refreshWithoutGps("Seu navegador não oferece GPS. Os perfis foram atualizados sem localização.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const userId = currentUserId;
          if (!userId) throw new Error("Usuário não encontrado.");

          const latitude = position.coords.latitude;
          const longitude = position.coords.longitude;
          const activeAt = new Date().toISOString();

          const { error } = await supabase
            .from("profiles")
            .update({ latitude, longitude, last_active_at: activeAt, updated_at: activeAt })
            .eq("id", userId);

          if (error) throw error;

          setLocationSaved(true);
          setUserLocation({ latitude, longitude });
          await loadNearbyProfiles(latitude, longitude);

          showToast({
            title: "Discovery atualizado",
            body: "Sua localização foi atualizada e os perfis foram ordenados por proximidade.",
          });
        } catch (error) {
          console.error("ERRO AO ATUALIZAR LOCALIZAÇÃO E DISCOVERY:", error);
          setMessage(error?.message || "Não foi possível atualizar sua localização.");
          await refreshWithoutGps("Os perfis foram atualizados, mas não foi possível atualizar o GPS.");
        } finally {
          setLocationLoading(false);
          setDiscoveryLoading(false);
        }
      },
      async (error) => {
        console.warn("GPS não autorizado ou indisponível; atualizando Discovery sem GPS:", error);
        const body = error?.code === 1
          ? "O acesso ao GPS não foi permitido. Os perfis foram atualizados mesmo assim."
          : "Não foi possível atualizar o GPS. Os perfis foram atualizados mesmo assim.";
        await refreshWithoutGps(body);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  }


  function isValidUuid(value) {
    return typeof value === "string" &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
  }

  async function getBlockedUserIds(userId = null) {
    try {
      let currentId = userId || currentUserId;

      if (!isValidUuid(currentId)) {
        const { data: { user } } = await supabase.auth.getUser();
        currentId = user?.id || null;
      }

      if (!isValidUuid(currentId)) {
        return new Set();
      }

      const { data, error } = await supabase
        .from("blocked_users")
        .select("user_id, blocked_user_id")
        .or(`user_id.eq.${currentId},blocked_user_id.eq.${currentId}`);

      if (error) throw error;

      const blockedIds = new Set();

      (data || []).forEach((row) => {
        if (row.user_id === currentId && isValidUuid(row.blocked_user_id)) {
          blockedIds.add(row.blocked_user_id);
        }

        if (row.blocked_user_id === currentId && isValidUuid(row.user_id)) {
          blockedIds.add(row.user_id);
        }
      });

      return blockedIds;
    } catch (error) {
      console.error("ERRO AO CARREGAR BLOQUEIOS BIDIRECIONAIS:", error);
      return new Set();
    }
  }

  async function isUserBlocked(blockedUserId, userId = null) {
    if (!isValidUuid(blockedUserId)) return false;

    try {
      let currentId = userId || currentUserId;

      if (!isValidUuid(currentId)) {
        const { data: { user } } = await supabase.auth.getUser();
        currentId = user?.id || null;
      }

      if (!isValidUuid(currentId) || currentId === blockedUserId) return false;

      if (blockedUsers.some((item) => item.id === blockedUserId)) {
        return true;
      }

      const blockedIds = await getBlockedUserIds(currentId);
      return blockedIds.has(blockedUserId);
    } catch (error) {
      console.error("ERRO AO VERIFICAR BLOQUEIO:", error);
      return false;
    }
  }

  async function loadBlockedUsers() {
    setBlockedUsersLoading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from("blocked_users")
        .select("blocked_user_id")
        .eq("user_id", user.id);

      if (error) throw error;

      const blockedIds = (data || []).map((row) => row.blocked_user_id);

      if (!blockedIds.length) {
        setBlockedUsers([]);
        return;
      }

      const { data: profiles, error: profilesError } = await supabase
        .from("profiles")
        .select("id, name, birth_date")
        .in("id", blockedIds);

      if (profilesError) throw profilesError;

      const orderedProfiles = blockedIds
        .map((id) => (profiles || []).find((profile) => profile.id === id))
        .filter(Boolean);

      setBlockedUsers(orderedProfiles);

      setNearbyProfiles((current) =>
        current.filter((profile) => !blockedIds.includes(profile.id))
      );
      setMapProfiles((current) =>
        current.filter((profile) => !blockedIds.includes(profile.id))
      );
      setLikedProfiles((current) =>
        current.filter((profile) => !blockedIds.includes(profile.id))
      );
      setMatchedProfiles((current) =>
        current.filter((profile) => !blockedIds.includes(profile.id))
      );
      setViewedProfiles((current) =>
        current.filter((profile) => !blockedIds.includes(profile.id))
      );
      // Conversas existentes permanecem no histórico mesmo após o bloqueio.
      // O bloqueio impede novas interações, mas não apaga a conversa.
    } catch (error) {
      console.error("ERRO AO CARREGAR BLOQUEADOS:", error);
      setMessage("Não foi possível carregar os usuários bloqueados.");
    } finally {
      setBlockedUsersLoading(false);
    }
  }

  useEffect(() => {
    if (screen === "settings" && currentUserId) {
      loadBlockedUsers();
    }
  }, [screen, currentUserId]);

  useEffect(() => {
    if (!currentUserId) {
      setPinnedConversationIds([]);
      return;
    }

    try {
      const stored = window.localStorage.getItem(
        `moon_pinned_conversations_${currentUserId}`
      );
      const parsed = stored ? JSON.parse(stored) : [];
      setPinnedConversationIds(
        Array.isArray(parsed) ? parsed.filter(Boolean) : []
      );
    } catch (error) {
      console.error("ERRO AO CARREGAR CONVERSAS FIXADAS:", error);
      setPinnedConversationIds([]);
    }
  }, [currentUserId]);

  useEffect(() => {
    if (!isValidUuid(currentUserId)) return;

    const removeBlockedUserFromInterface = (otherUserId) => {
      if (!isValidUuid(otherUserId) || otherUserId === currentUserId) return;

      setNearbyProfiles((current) =>
        current.filter((item) => item.id !== otherUserId)
      );
      setMapProfiles((current) =>
        current.filter((item) => item.id !== otherUserId)
      );
      setLikedProfiles((current) =>
        current.filter((item) => item.id !== otherUserId)
      );
      setMatchedProfiles((current) =>
        current.filter((item) => item.id !== otherUserId)
      );
      setViewedProfiles((current) =>
        current.filter((item) => item.id !== otherUserId)
      );
      // A conversa existente permanece no histórico. O bloqueio será
      // aplicado às ações de abrir perfil e enviar novas mensagens.
      if (chatTarget?.id === otherUserId) {
        setChatTarget(null);
        setChatConversation(null);
        setChatBlocked(false);
        setChatMessages([]);
        setChatText("");
        setChatReplyToMessage(null);
        setChatTyping(false);
        setShowChatMenu(false);
        setScreen("inside");
      }

      if (selectedProfile?.id === otherUserId) {
        setSelectedProfile(null);
        setSelectedProfilePhotos([]);
        setShowSelectedProfileMenu(false);
      }

      if (selectedMapProfile?.id === otherUserId) {
        setSelectedMapProfile(null);
        setSelectedMapProfileLoading(false);
      }
    };

    const channel = supabase
      .channel(`moon-blocks-${currentUserId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "blocked_users",
        },
        (payload) => {
          const row = payload?.new;
          if (!row) return;

          const affectsCurrentUser =
            row.user_id === currentUserId ||
            row.blocked_user_id === currentUserId;

          if (!affectsCurrentUser) return;

          const otherUserId =
            row.user_id === currentUserId
              ? row.blocked_user_id
              : row.user_id;

          removeBlockedUserFromInterface(otherUserId);
        }
      )
      .subscribe();

    const directBlockChannel = supabase
      .channel(`moon-direct-block-${currentUserId}`)
      .on(
        "broadcast",
        { event: "user_blocked" },
        (payload) => {
          const blockedUserId = payload?.payload?.blockedUserId;

          if (!isValidUuid(blockedUserId) || blockedUserId !== currentUserId) {
            return;
          }

          const blockerId = payload?.payload?.blockerId;
          if (!isValidUuid(blockerId) || blockerId === currentUserId) return;

          removeBlockedUserFromInterface(blockerId);
          showToast({
            icon: "⊘",
            title: "Usuário bloqueado",
            body: "Este perfil não está mais disponível para você.",
          });
        }
      )
      .subscribe();

    // Canal global: garante que quem foi bloqueado também perca imediatamente
    // o acesso visual ao perfil de quem realizou o bloqueio.
    const globalBlockChannel = supabase
      .channel("moon-block-events")
      .on(
        "broadcast",
        { event: "user_blocked" },
        (payload) => {
          const blockedUserId = payload?.payload?.blockedUserId;
          const blockerId = payload?.payload?.blockerId;

          if (blockedUserId !== currentUserId) return;
          if (!isValidUuid(blockerId) || blockerId === currentUserId) return;

          removeBlockedUserFromInterface(blockerId);
          setBlockedUsers((current) => {
            if (current.some((item) => item.id === blockerId)) return current;
            return [
              ...current,
              { id: blockerId, name: "Usuário", birth_date: null },
            ];
          });
        }
      )
      .on(
        "broadcast",
        { event: "user_unblocked" },
        async (payload) => {
          const unblockedUserId = payload?.payload?.unblockedUserId;
          const unblockerId = payload?.payload?.unblockerId;

          if (unblockedUserId !== currentUserId) return;
          if (!isValidUuid(unblockerId) || unblockerId === currentUserId) return;

          setChatBlocked(false);

          if (
            userLocation.latitude !== null &&
            userLocation.longitude !== null
          ) {
            await Promise.all([
              loadNearbyProfiles(
                userLocation.latitude,
                userLocation.longitude
              ),
              loadMapProfiles(
                userLocation.latitude,
                userLocation.longitude,
                mapRadius
              ),
            ]);
          }

          await Promise.all([
            loadLikedProfiles(),
            loadMatchedProfiles(),
            loadConversations(),
            loadBlockedUsers(),
          ]);
        }
      )
      .on(
        "postgres_changes",
        {
          event: "DELETE",
          schema: "public",
          table: "blocked_users",
        },
        async (payload) => {
          const row = payload?.old;
          if (!row) return;

          const affectsCurrentUser =
            row.user_id === currentUserId ||
            row.blocked_user_id === currentUserId;

          if (!affectsCurrentUser) return;

          const otherUserId =
            row.user_id === currentUserId
              ? row.blocked_user_id
              : row.user_id;

          if (!isValidUuid(otherUserId) || otherUserId === currentUserId) return;

          setBlockedUsers((current) =>
            current.filter((item) => item.id !== otherUserId)
          );

          if (userLocation.latitude !== null && userLocation.longitude !== null) {
            await Promise.all([
              loadNearbyProfiles(userLocation.latitude, userLocation.longitude),
              loadMapProfiles(
                userLocation.latitude,
                userLocation.longitude,
                mapRadius
              ),
            ]);
          }

          await Promise.all([
            loadLikedProfiles(),
            loadMatchedProfiles(),
            loadConversations(),
          ]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
      supabase.removeChannel(directBlockChannel);
      supabase.removeChannel(globalBlockChannel);
    };
  }, [currentUserId, chatTarget?.id, selectedProfile?.id, selectedMapProfile?.id]);

  async function handleUnblock(profile) {
    if (!profile?.id) return;

    const confirmUnblock = window.confirm(
      `Deseja desbloquear ${profile?.name || "este usuário"}?`
    );

    if (!confirmUnblock) return;

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Usuário não encontrado.");

      const { error } = await supabase.rpc("unblock_user", {
        p_blocked_user_id: profile.id,
      });

      if (error) throw error;

      const unblockPayload = {
        unblockerId: user.id,
        unblockedUserId: profile.id,
      };

      const directUnblockChannel = supabase.channel(
        `moon-direct-unblock-${profile.id}`
      );
      await directUnblockChannel.subscribe();
      await directUnblockChannel.send({
        type: "broadcast",
        event: "user_unblocked",
        payload: unblockPayload,
      });

      const globalUnblockChannel = supabase.channel("moon-unblock-events");
      await globalUnblockChannel.subscribe();
      await globalUnblockChannel.send({
        type: "broadcast",
        event: "user_unblocked",
        payload: unblockPayload,
      });

      window.setTimeout(() => {
        supabase.removeChannel(directUnblockChannel);
        supabase.removeChannel(globalUnblockChannel);
      }, 1500);

      setBlockedUsers((current) =>
        current.filter((item) => item.id !== profile.id)
      );

      // Se a conversa com este usuário ainda estiver aberta,
      // libera o chat e restaura a conversa existente após o desbloqueio.
      if (chatTarget?.id === profile.id) {
        setChatBlocked(false);
        setMessage("");

        const { data: refreshedConversation, error: conversationError } =
          await supabase
            .from("conversations")
            .select("*")
            .or(
              `and(user_one_id.eq.${user.id},user_two_id.eq.${profile.id}),and(user_one_id.eq.${profile.id},user_two_id.eq.${user.id})`
            )
            .maybeSingle();

        if (conversationError) throw conversationError;

        if (refreshedConversation) {
          const { data: reopenedConversation, error: reopenError } =
            await supabase.rpc("reopen_conversation_after_unblock", {
              p_conversation_id: refreshedConversation.id,
            });

          if (reopenError) throw reopenError;

          setChatConversation(reopenedConversation);
          setChatRefusalMarkedAt(null);
          setChatRefusalPending(false);
          setDismissedInsistenceWarningMessageIds([]);
        }
      }

      setSelectedProfile((current) =>
        current?.id === profile.id ? null : current
      );
      setSelectedMapProfile((current) =>
        current?.id === profile.id ? null : current
      );

      showToast({
        icon: "↩",
        title: "Usuário desbloqueado",
        body: "O perfil foi desbloqueado e voltou a ficar disponível.",
      });

      const refreshTasks = [loadBlockedUsers()];

      if (userLocation.latitude !== null && userLocation.longitude !== null) {
        refreshTasks.push(
          loadNearbyProfiles(userLocation.latitude, userLocation.longitude),
          loadMapProfiles(
            userLocation.latitude,
            userLocation.longitude,
            mapRadius
          )
        );
      }

      refreshTasks.push(
        loadLikedProfiles(),
        loadMatchedProfiles(),
        loadConversations()
      );

      await Promise.all(refreshTasks);
    } catch (error) {
      console.error("ERRO AO DESBLOQUEAR USUÁRIO:", error);
      setMessage(error.message || "Não foi possível desbloquear o usuário.");
    }
  }
  async function handleBlock(profile) {
    if (!isValidUuid(profile?.id)) {
      console.error("TENTATIVA DE BLOQUEIO COM ID INVÁLIDO:", profile?.id);
      setMessage("Não foi possível bloquear este perfil porque o ID do usuário é inválido.");
      return;
    }

    const confirmBlock = window.confirm(
      `Deseja realmente bloquear ${profile?.name || "este perfil"}?`
    );

    if (!confirmBlock) return;

    setMessage("");

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Usuário não encontrado.");

      if (user.id === profile.id) {
        throw new Error("Você não pode bloquear seu próprio perfil.");
      }

      const { error: blockError } = await supabase.rpc("block_user", {
        p_blocked_user_id: profile.id,
      });

      if (blockError) throw blockError;

      setBlockedUsers((current) => {
        if (current.some((item) => item.id === profile.id)) return current;
        return [
          ...current,
          {
            id: profile.id,
            name: profile.name || "Usuário",
            birth_date: profile.birth_date || null,
          },
        ];
      });

      setNearbyProfiles((current) => current.filter((item) => item.id !== profile.id));
      setMapProfiles((current) => current.filter((item) => item.id !== profile.id));
      setLikedProfiles((current) => current.filter((item) => item.id !== profile.id));
      setMatchedProfiles((current) => current.filter((item) => item.id !== profile.id));
      setViewedProfiles((current) => current.filter((item) => item.id !== profile.id));

      setConversations((current) =>
        current.map((conversation) =>
          conversation.profile?.id === profile.id
            ? { ...conversation, isBlocked: true }
            : conversation
        )
      );

      const wasCurrentChat =
        chatTarget?.id === profile.id ||
        (chatConversation &&
          (chatConversation.user_one_id === profile.id ||
            chatConversation.user_two_id === profile.id));

      if (wasCurrentChat) {
        setChatTarget(null);
        setChatConversation(null);
        setChatBlocked(false);
        setChatMessages([]);
        setChatText("");
        setChatReplyToMessage(null);
        setChatTyping(false);
        setShowChatMenu(false);
        setChatBlocked(false);
        setScreen("conversations");
      }

      if (selectedProfile?.id === profile.id) {
        setSelectedProfile(null);
        setSelectedProfilePhotos([]);
        setShowSelectedProfileMenu(false);
      }

      if (selectedMapProfile?.id === profile.id) {
        setSelectedMapProfile(null);
        setSelectedMapProfileLoading(false);
      }

      const blockPayload = { blockerId: user.id, blockedUserId: profile.id };
      const directBlockChannel = supabase.channel(`moon-direct-block-${profile.id}`);
      await directBlockChannel.subscribe();
      await directBlockChannel.send({ type: "broadcast", event: "user_blocked", payload: blockPayload });

      const globalBlockChannel = supabase.channel("moon-block-events");
      await globalBlockChannel.subscribe();
      await globalBlockChannel.send({ type: "broadcast", event: "user_blocked", payload: blockPayload });

      window.setTimeout(() => {
        supabase.removeChannel(directBlockChannel);
        supabase.removeChannel(globalBlockChannel);
      }, 1500);

      await loadBlockedUsers();

      showToast({
        title: "Perfil bloqueado",
        body: "A conta ficou indisponível para os dois perfis. A conversa existente foi mantida no histórico.",
      });
    } catch (error) {
      console.error("ERRO AO BLOQUEAR USUÁRIO:", error);
      setChatBlocked(false);
      setMessage(error?.message || "Não foi possível bloquear este perfil.");
    }
  }

  async function handleReport(profile) {
    if (!profile?.id) return;

    if (!reportReason) {
      setMessage("Selecione um motivo para denunciar.");
      return;
    }

    setMessage("");

    try {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        throw new Error("Usuário não encontrado.");
      }

      if (profile.id === user.id) {
        setMessage("Você não pode denunciar seu próprio perfil.");
        return;
      }

      const description = reportDescription.trim() || null;

      const { error } = await supabase
        .from("reports")
        .insert({
          reporter_id: user.id,
          reported_user_id: profile.id,
          reason: reportReason,
          description,
        });

      if (error) {
        if (
          error.code === "23505" &&
          error.message?.includes("reports_unique_reporter_reported")
        ) {
          setReportTarget(null);
          setReportReason("");
          setReportDescription("");
          setContextualReportMessageId(null);
          showToast({
            title: "DENÚNCIA JÁ REGISTRADA",
            body: "Você já denunciou este perfil. Nossa equipe já recebeu essa ocorrência.",
          });
          return;
        }

        throw error;
      }

      if (reportReason === "Insistência após recusa") {
        const messageIdMatch = description?.match(/mensagem\s+([0-9a-f-]{36})/i);
        const evidenceMessageId = messageIdMatch?.[1] || null;

        const { error: abusiveEventError } = await supabase
          .from("abusive_approach_events")
          .insert({
            user_id: profile.id,
            reported_by: user.id,
            conversation_id: chatConversation?.id || null,
            evidence_message_id: evidenceMessageId,
            reason: "Insistência após recusa",
            status: "pending",
          });

        if (abusiveEventError) {
          console.error("ERRO AO REGISTRAR OCORRÊNCIA DE ABORDAGEM ABUSIVA:", abusiveEventError);
          throw abusiveEventError;
        }
      }

      if (reportReason === "Perfil falso") {
        const { error: fakeProfileEventError } = await supabase
          .from("fake_profile_events")
          .insert({
            user_id: profile.id,
            reported_by: user.id,
            conversation_id: chatConversation?.id || null,
            evidence_message_id: null,
            reason: "Perfil falso",
            details: description,
            status: "pending",
          });

        if (fakeProfileEventError) {
          console.error("ERRO AO REGISTRAR OCORRÊNCIA DE PERFIL FALSO:", fakeProfileEventError);
          throw fakeProfileEventError;
        }
      }

      const submittedContextualMessageId = contextualReportMessageId;

      setReportTarget(null);
      setReportReason("");
      setReportDescription("");
      setContextualReportMessageId(null);

      if (submittedContextualMessageId) {
        setDismissedOffensiveMessageIds((current) =>
          current.includes(submittedContextualMessageId)
            ? current
            : [...current, submittedContextualMessageId]
        );
        setDismissedThreatMessageIds((current) =>
          current.includes(submittedContextualMessageId)
            ? current
            : [...current, submittedContextualMessageId]
        );
      }

      showToast({
        title: "DENÚNCIA ENVIADA",
        body: "Obrigado por ajudar a manter a MOON segura.",
      });
    } catch (error) {
      console.error("ERRO AO DENUNCIAR PERFIL:", error);
      setMessage(error.message || "Não foi possível enviar a denúncia.");
    } finally {
      setReportSubmitting(false);
    }
  }

  async function handleLike(profileId, profile = null) {
    setMessage("");

    try {
      const {
        data: {
          user,
        },
      } = await supabase.auth.getUser();

      if (!user) {
        throw new Error(
          "Usuário não encontrado."
        );
      }

      const {
        data: insertedLike,
        error,
      } = await supabase
        .from("likes")
        .insert({
          user_id: user.id,
          liked_user_id: profileId,
        })
        .select("id")
        .single();

      if (!error) {
        const { data: reciprocalLike, error: reciprocalError } = await supabase
          .from("likes")
          .select("id")
          .eq("user_id", profileId)
          .eq("liked_user_id", user.id)
          .maybeSingle();

        if (reciprocalError) {
          console.error("ERRO AO VERIFICAR MATCH:", reciprocalError);
        }

        if (insertedLike?.id) {
          await triggerMoonPush("like", insertedLike.id);
        }

        if (reciprocalLike) {
          const [userOneId, userTwoId] = [user.id, profileId].sort();

          const { error: matchError } = await supabase
            .from("matches")
            .upsert(
              {
                user_one_id: userOneId,
                user_two_id: userTwoId,
              },
              {
                onConflict: "user_one_id,user_two_id",
                ignoreDuplicates: true,
              }
            );

          if (matchError) {
            console.error("ERRO AO REGISTRAR MATCH:", matchError);
          } else {
            const { data: existingMatchNotifications, error: notificationCheckError } = await supabase
              .from("notifications")
              .select("id, user_id, actor_id")
              .eq("type", "match")
              .or(`and(user_id.eq.${profileId},actor_id.eq.${user.id}),and(user_id.eq.${user.id},actor_id.eq.${profileId})`)
              .limit(10);

            if (notificationCheckError) {
              console.error("ERRO AO VERIFICAR NOTIFICACOES DE MATCH:", notificationCheckError);
            }

            const existingPairs = new Set(
              (existingMatchNotifications || []).map((item) => `${item.user_id}:${item.actor_id}`)
            );

            const notificationsToCreate = [
              {
                user_id: profileId,
                actor_id: user.id,
                type: "match",
                is_read: false,
              },
              {
                user_id: user.id,
                actor_id: profileId,
                type: "match",
                is_read: false,
              },
            ].filter((item) => !existingPairs.has(`${item.user_id}:${item.actor_id}`));

            if (notificationsToCreate.length > 0) {
              const { error: matchNotificationError } = await supabase
                .from("notifications")
                .insert(notificationsToCreate);

              if (matchNotificationError) {
                console.error("ERRO AO CRIAR NOTIFICACOES DE MATCH:", matchNotificationError);
              }
            }
          }

          const matchedProfile =
            profile ||
            nearbyProfiles.find((item) => item.id === profileId) ||
            likedProfiles.find((item) => item.id === profileId) ||
            matchedProfiles.find((item) => item.id === profileId) ||
            selectedProfile;

          const targetPhoto =
            matchedProfile?.photoUrl ||
            selectedProfilePhotos.find((photo) => photo.is_primary)?.publicUrl ||
            selectedProfilePhotos[0]?.publicUrl ||
            null;

          const ownPhoto =
            photos.find((photo) => photo.is_primary)?.publicUrl ||
            photos[0]?.publicUrl ||
            null;

          setMatchTarget({
            profile: matchedProfile || { id: profileId, name: "Perfil" },
            targetPhoto,
            ownPhoto,
          });

          return;
        }
      }

      if (error) {
        if (
          error.code === "23505"
        ) {
          showToast({
                title: "Você já curtiu este perfil.",
            body: "Essa curtida já foi registrada.",
          });
          return;
        }

        throw error;
      }

      showToast({
        title: "Perfil curtido",
        body: "Sua curtida foi enviada.",
      });

    } catch (error) {
      console.error(
        "ERRO AO CURTIR PERFIL:",
        error
      );

      setMessage(
        error.message ||
        "Não foi possível curtir este perfil."
      );
    }
  }

  async function markConversationAsRead(conversationId) {
    if (!readReceiptsEnabled || !conversationId || !currentUserId) {
      return;
    }

    const readAt = new Date().toISOString();

    const { error } = await supabase
      .from("messages")
      .update({ read_at: readAt })
      .eq("conversation_id", conversationId)
      .neq("sender_id", currentUserId)
      .is("read_at", null);

    if (error) {
      console.error("ERRO AO MARCAR MENSAGENS COMO LIDAS:", error);
      return;
    }

    setConversations((currentConversations) =>
      currentConversations.map((conversation) =>
        conversation.id === conversationId
          ? {
              ...conversation,
              unreadCount: 0,
            }
          : conversation
      )
    );
  }

  useEffect(() => {
    if (screen !== "chat" || !chatConversation?.id) {
      return;
    }

    const conversationId = chatConversation.id;
    let isMounted = true;

    async function startChatRealtime() {
      await loadMessages(conversationId);
    }

    startChatRealtime();

    const channel = supabase
      .channel(`moon-chat-${conversationId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `conversation_id=eq.${conversationId}`,
        },
        (payload) => {
          const newMessage = payload.new;

          if (!isMounted || !newMessage?.id) return;

          hydrateChatMessages([newMessage]).then(([hydratedMessage]) => {
            if (!isMounted || !hydratedMessage?.id) return;

            setChatMessages((currentMessages) => {
              if (currentMessages.some((message) => message.id === hydratedMessage.id)) {
                return currentMessages;
              }

              return [...currentMessages, hydratedMessage];
            });

            setConversations((currentConversations) =>
              currentConversations.map((conversation) =>
                conversation.id === conversationId
                  ? {
                      ...conversation,
                      lastMessage: {
                        content: hydratedMessage.content,
                        created_at: hydratedMessage.created_at,
                        sender_id: hydratedMessage.sender_id,
                      },
                      unreadCount:
                        hydratedMessage.sender_id === currentUserId
                          ? conversation.unreadCount || 0
                          : (conversation.unreadCount || 0) + 1,
                    }
                  : conversation
              )
            );
          });

          if (newMessage.sender_id !== currentUserId) {
            markConversationAsRead(conversationId);
          }
        }
      )
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "messages",
          filter: `conversation_id=eq.${conversationId}`,
        },
        (payload) => {
          const updatedMessage = payload.new;

          if (!isMounted || !updatedMessage?.id) return;

          setChatMessages((currentMessages) =>
            currentMessages.map((message) =>
              message.id === updatedMessage.id
                ? { ...message, ...updatedMessage }
                : message
            )
          );
        }
      )
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "message_reactions",
          filter: `conversation_id=eq.${conversationId}`,
        },
        (payload) => {
          if (!isMounted) return;
          if (payload.eventType === "INSERT" && payload.new?.id) {
            setChatMessageReactions((current) => current.some((item) => item.id === payload.new.id) ? current : [...current, payload.new]);
          } else if (payload.eventType === "DELETE" && payload.old?.id) {
            setChatMessageReactions((current) => current.filter((item) => item.id !== payload.old.id));
          } else if (payload.eventType === "UPDATE" && payload.new?.id) {
            setChatMessageReactions((current) => current.map((item) => item.id === payload.new.id ? payload.new : item));
          }
        }
      )
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "conversations",
          filter: `id=eq.${conversationId}`,
        },
        (payload) => {
          const updatedConversation = payload.new;

          if (!isMounted || !updatedConversation?.id) return;

          setChatConversation((currentConversation) =>
            currentConversation?.id === updatedConversation.id
              ? { ...currentConversation, ...updatedConversation }
              : currentConversation
          );

          if (updatedConversation.ended_by_interest_at) {
            setChatText("");
            setChatReplyToMessage(null);
            setChatTyping(false);
            setShowChatAttachMenu(false);
            setMessage("CONVERSA ENCERRADA");
          }

          setConversations((currentConversations) =>
            currentConversations.map((conversation) =>
              conversation.id === updatedConversation.id
                ? { ...conversation, ...updatedConversation }
                : conversation
            )
          );
        }
      )
      .on(
        "broadcast",
        {
          event: "typing",
        },
        (payload) => {
          const typingUserId = payload?.payload?.userId;

          if (!isMounted || !typingUserId || typingUserId === currentUserId) {
            return;
          }

          setChatTyping(Boolean(payload?.payload?.isTyping));
        }
      )

    chatRealtimeChannelRef.current = channel;

    channel.subscribe((status) => {
      chatChannelReadyRef.current = status === "SUBSCRIBED";
    });

    return () => {
      isMounted = false;

      if (chatTypingTimeoutRef.current) {
        clearTimeout(chatTypingTimeoutRef.current);
        chatTypingTimeoutRef.current = null;
      }

      if (chatChannelReadyRef.current && chatRealtimeChannelRef.current && currentUserId) {
        chatRealtimeChannelRef.current.send({
          type: "broadcast",
          event: "typing",
          payload: {
            userId: currentUserId,
            isTyping: false,
          },
        });
      }

      chatChannelReadyRef.current = false;
      setChatTyping(false);
      chatRealtimeChannelRef.current = null;
      supabase.removeChannel(channel);
    };
  }, [screen, chatConversation?.id, currentUserId]);

  async function hydrateChatMessages(messages) {
    const now = Date.now();

    return Promise.all(
      (messages || []).map(async (chatMessage) => {
        if (chatMessage.message_type !== "image" && chatMessage.message_type !== "video" && chatMessage.message_type !== "audio") {
          return chatMessage;
        }

        if (!chatMessage.media_url) {
          return chatMessage;
        }

        if (chatMessage.media_expires_at && new Date(chatMessage.media_expires_at).getTime() <= now) {
          return { ...chatMessage, media_signed_url: null, media_expired: true };
        }

        try {
          const bucket = chatMessage.message_type === "audio" ? "chat-audio" : "chat-media";
          const { data, error } = await supabase.storage
            .from(bucket)
            .createSignedUrl(chatMessage.media_url, 60 * 60);

          if (error) throw error;

          return {
            ...chatMessage,
            media_signed_url: data?.signedUrl || null,
          };
        } catch (error) {
          console.error("ERRO AO GERAR URL TEMPORÁRIA DA MÍDIA:", error);
          return { ...chatMessage, media_signed_url: null };
        }
      })
    );
  }

  async function loadMessages(conversationId) {
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .eq("conversation_id", conversationId)
      .order("created_at", {
        ascending: true,
      });

    if (error) {
      console.error(
        "ERRO AO CARREGAR MENSAGENS:",
        error
      );
      return;
    }

    const hydratedMessages = await hydrateChatMessages(data || []);
    const privateShareIds = hydratedMessages.filter((item) => item.message_type === "private_album" && item.media_url).map((item) => item.media_url);
    if (privateShareIds.length) {
      const { data: shares } = await supabase.from("moon_private_album_shares").select("id, moon_private_albums(name, moon_private_album_media(id))").in("id", privateShareIds);
      const shareMap = new Map((shares || []).map((share) => [share.id, share]));
      hydratedMessages.forEach((item) => { const share = shareMap.get(item.media_url); if (share) { item.private_album_name = share.moon_private_albums?.name; item.private_album_count = share.moon_private_albums?.moon_private_album_media?.length || 0; } });
    }

    const firstUnreadMessage = (hydratedMessages || []).find(
      (message) =>
        message.sender_id !== currentUserId &&
        !message.read_at
    );

    setChatUnreadDividerMessageId(firstUnreadMessage?.id || null);
    setChatMessages(hydratedMessages);
    try {
      const { data: reactions, error: reactionsError } = await supabase
        .from("message_reactions")
        .select("id, message_id, user_id, reaction")
        .eq("conversation_id", conversationId);
      if (reactionsError) throw reactionsError;
      setChatMessageReactions(reactions || []);
    } catch (reactionError) {
      console.warn("REAÇÕES NÃO CARREGADAS. APLIQUE O SQL DE message_reactions ENTREGUE COM O APP:", reactionError);
      setChatMessageReactions([]);
    }
    await markConversationAsRead(conversationId);
  }

  useEffect(() => {
    if (
      screen !== "chat" ||
      !chatUnreadDividerMessageId ||
      !chatMessages.length
    ) {
      return;
    }

    const timeout = window.setTimeout(() => {
      const element = document.getElementById(
        `moon-chat-message-${chatUnreadDividerMessageId}`
      );

      element?.scrollIntoView({
        behavior: "auto",
        block: "start",
      });
    }, 50);

    return () => window.clearTimeout(timeout);
  }, [screen, chatMessages.length, chatUnreadDividerMessageId]);

  useEffect(() => {
    if (screen !== "chat" || !chatMessagesContainerRef.current) {
      return;
    }

    const timeout = window.setTimeout(() => {
      const container = chatMessagesContainerRef.current;
      if (!container) return;

      container.scrollTo({
        top: container.scrollHeight,
        behavior: "auto",
      });
    }, 50);

    return () => window.clearTimeout(timeout);
  }, [screen, chatMessages.length]);

  function getConversationDistance(profile) {
    if (
      !profile ||
      profile.latitude === null ||
      profile.latitude === undefined ||
      profile.longitude === null ||
      profile.longitude === undefined ||
      userLocation.latitude === null ||
      userLocation.latitude === undefined ||
      userLocation.longitude === null ||
      userLocation.longitude === undefined
    ) {
      return null;
    }

    const toRadians = (value) => (value * Math.PI) / 180;
    const earthRadiusKm = 6371;
    const dLat = toRadians(
      profile.latitude - userLocation.latitude
    );
    const dLon = toRadians(
      profile.longitude - userLocation.longitude
    );

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRadians(userLocation.latitude)) *
        Math.cos(toRadians(profile.latitude)) *
        Math.sin(dLon / 2) ** 2;

    const c =
      2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return earthRadiusKm * c;
  }

  async function loadConversations() {
    setConversationsLoading(true);

    try {
      const userId = currentUserId;

      if (!userId) {
        throw new Error("Usuário não encontrado.");
      }

      const blockedIds = await getBlockedUserIds(userId);
      let hiddenConversationIds = [];
      try {
        hiddenConversationIds = JSON.parse(
          window.localStorage.getItem(`moon_hidden_conversations_${userId}`) || "[]"
        );
        if (!Array.isArray(hiddenConversationIds)) hiddenConversationIds = [];
      } catch (storageError) {
        console.warn("NÃO FOI POSSÍVEL LER CONVERSAS OCULTAS:", storageError);
      }

      const { data, error } = await supabase
        .from("conversations")
        .select("*")
        .or(`user_one_id.eq.${userId},user_two_id.eq.${userId}`)
        .order("created_at", { ascending: false });

      if (error) {
        throw error;
      }

      const conversationsWithProfiles =
        await Promise.all(
          (data || [])
            .filter((conversation) => !hiddenConversationIds.includes(conversation.id))
            .map(async (conversation) => {
            const otherUserId =
              conversation.user_one_id === userId
                ? conversation.user_two_id
                : conversation.user_one_id;

            const isBlockedConversation = blockedIds.has(otherUserId);

            const { data: profile, error: profileError } =
              await supabase
                .from("profiles")
                .select(
                  "id, name, city, birth_date, last_active_at, latitude, longitude"
                )
                .eq("id", otherUserId)
                .maybeSingle();

            if (profileError || !profile) {
              return null;
            }

            const { data: photoData } = await supabase
              .from("profile_photos")
              .select("storage_path, is_primary")
              .eq("user_id", otherUserId)
              .order("is_primary", {
                ascending: false,
              })
              .order("created_at", {
                ascending: true,
              })
              .limit(1);

            let photoUrl = null;

            if (photoData && photoData.length > 0) {
              const { data: publicData } = supabase.storage
                .from("profile-photos")
                .getPublicUrl(photoData[0].storage_path);

              photoUrl = publicData.publicUrl;
            }

            const { data: lastMessageData } = await supabase
              .from("messages")
              .select("content, created_at, sender_id")
              .eq("conversation_id", conversation.id)
              .order("created_at", {
                ascending: false,
              })
              .limit(1);

            // Conversas só entram na lista depois de existir uma mensagem real.
            if (!lastMessageData || lastMessageData.length === 0) {
              return null;
            }

            const { count: unreadCount } = await supabase
              .from("messages")
              .select("id", { count: "exact", head: true })
              .eq("conversation_id", conversation.id)
              .neq("sender_id", userId)
              .is("read_at", null);

            return {
              ...conversation,
              profile,
              photoUrl,
              lastMessage:
                lastMessageData && lastMessageData.length > 0
                  ? lastMessageData[0]
                  : null,
              unreadCount: unreadCount || 0,
              isBlocked: isBlockedConversation,
            };
          })
        );

      setConversations(
        conversationsWithProfiles.filter(Boolean)
      );
    } catch (error) {
      console.error(
        "ERRO AO CARREGAR CONVERSAS:",
        error
      );

      setMessage(
        error.message ||
        "Não foi possível carregar suas conversas."
      );
    } finally {
      setConversationsLoading(false);
    }
  }
  async function loadLikedProfiles() {
    setLikesLoading(true);

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        throw new Error("Usuário não encontrado.");
      }

      const blockedIds = await getBlockedUserIds(user.id);

      const { data, error } = await supabase
        .from("likes")
        .select("user_id, created_at")
        .eq("liked_user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) {
        throw error;
      }

      const profiles = await Promise.all(
        (data || [])
          .filter((like) => !blockedIds.has(like.user_id))
          .map(async (like) => {
            const { data: profile, error: profileError } = await supabase
              .from("profiles")
              .select("id, name, city, birth_date, last_active_at")
              .eq("id", like.user_id)
              .maybeSingle();

            if (profileError || !profile || blockedIds.has(profile.id)) {
              return null;
            }

            const { data: photoData } = await supabase
              .from("profile_photos")
              .select("storage_path, is_primary")
              .eq("user_id", profile.id)
              .order("is_primary", { ascending: false })
              .order("created_at", { ascending: true })
              .limit(1);

            let photoUrl = null;

            if (photoData && photoData.length > 0) {
              const { data: publicData } = supabase.storage
                .from("profile-photos")
                .getPublicUrl(photoData[0].storage_path);
              photoUrl = publicData.publicUrl;
            }

            return { ...profile, photoUrl };
          })
      );

      setLikedProfiles(profiles.filter(Boolean));
    } catch (error) {
      console.error("ERRO AO CARREGAR CURTIDAS:", error);
      setMessage(error.message || "Não foi possível carregar suas curtidas.");
    } finally {
      setLikesLoading(false);
    }
  }
  function formatProfileViewTime(value) {
    if (!value) return "VIU VOCÊ AGORA";

    const timestamp = new Date(value).getTime();
    if (!Number.isFinite(timestamp)) return "VIU VOCÊ AGORA";

    const diffSeconds = Math.max(0, Math.floor((Date.now() - timestamp) / 1000));
    if (diffSeconds < 60) return "VIU VOCÊ AGORA";
    const minutes = Math.floor(diffSeconds / 60);
    if (minutes < 60) return `VIU VOCÊ HÁ ${minutes}MIN`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `VIU VOCÊ HÁ ${hours}H`;
    const days = Math.floor(hours / 24);
    if (days === 1) return "VIU VOCÊ ONTEM";
    if (days < 30) return `VIU VOCÊ HÁ ${days}D`;
    return `VIU VOCÊ EM ${new Date(value).toLocaleDateString("pt-BR")}`;
  }

  async function loadProfileViewAccess() {
    if (!currentUserId) {
      setProfileViewAccess(null);
      return null;
    }

    setProfileViewAccessLoading(true);
    try {
      const { data, error } = await supabase.rpc("get_profile_view_access");
      if (error) throw error;
      setProfileViewAccess(data || null);
      return data || null;
    } catch (error) {
      console.error("ERRO AO VERIFICAR ACESSO A VIU VOCÊ:", error);
      setProfileViewAccess(null);
      return null;
    } finally {
      setProfileViewAccessLoading(false);
    }
  }

  async function loadViewedProfiles() {
    if (!currentUserId) {
      setViewedProfiles([]);
      return;
    }

    try {
      const { data, error } = await supabase.rpc("get_profile_viewers");
      if (error) throw error;

      const blockedIds = await getBlockedUserIds(currentUserId);
      const profiles = (data || [])
        .filter((profile) => profile?.id && profile.id !== currentUserId && !blockedIds.has(profile.id))
        .map((profile) => ({
          ...profile,
          photoUrl: profile.photo_storage_path
            ? supabase.storage.from("profile-photos").getPublicUrl(profile.photo_storage_path).data.publicUrl
            : null,
        }));

      setViewedProfiles(profiles);
    } catch (error) {
      console.error("ERRO AO CARREGAR VIU VOCÊ:", error);
      setViewedProfiles([]);
    }
  }

  async function openProfileViewers() {
    setLikesTab("quemviu");
    setMessage("");
    const access = await loadProfileViewAccess();
    if (access?.has_access) {
      await loadViewedProfiles();
    } else {
      setViewedProfiles([]);
    }
  }

  async function loadMatchedProfiles() {
    setConnectionsLoading(true);

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        throw new Error("Usuário não encontrado.");
      }

      const blockedIds = await getBlockedUserIds(user.id);

      const { data, error } = await supabase
        .from("matches")
        .select("user_one_id, user_two_id, created_at")
        .or(`user_one_id.eq.${user.id},user_two_id.eq.${user.id}`)
        .order("created_at", { ascending: false });

      if (error) {
        throw error;
      }

      const matchedUserIds = (data || [])
        .map((match) =>
          match.user_one_id === user.id
            ? match.user_two_id
            : match.user_one_id
        )
        .filter((profileId) => !blockedIds.has(profileId));

      const profiles = await Promise.all(
        matchedUserIds.map(async (profileId) => {
          const { data: profile, error: profileError } = await supabase
            .from("profiles")
            .select("id, name, city, birth_date, last_active_at")
            .eq("id", profileId)
            .maybeSingle();

          if (profileError || !profile || blockedIds.has(profile.id)) {
            return null;
          }

          const { data: photoData } = await supabase
            .from("profile_photos")
            .select("storage_path, is_primary")
            .eq("user_id", profile.id)
            .order("is_primary", { ascending: false })
            .order("created_at", { ascending: true })
            .limit(1);

          let photoUrl = null;

          if (photoData && photoData.length > 0) {
            const { data: publicData } = supabase.storage
              .from("profile-photos")
              .getPublicUrl(photoData[0].storage_path);
            photoUrl = publicData.publicUrl;
          }

          return { ...profile, photoUrl };
        })
      );

      setMatchedProfiles(profiles.filter(Boolean));
    } catch (error) {
      console.error("ERRO AO CARREGAR MATCHES:", error);
      setMessage(error.message || "Não foi possível carregar suas conexões.");
    } finally {
      setConnectionsLoading(false);
    }
  }
  async function markNotificationsAsRead(type) {
    if (!currentUserId || !type) return;

    const { error } = await supabase
      .from("notifications")
      .update({
        is_read: true,
        read_at: new Date().toISOString(),
      })
      .eq("user_id", currentUserId)
      .eq("type", type)
      .eq("is_read", false);

    if (error) {
      console.error("ERRO AO MARCAR NOTIFICACOES COMO LIDAS:", error);
      return;
    }

    setNotifications((current) =>
      current.map((item) =>
        item.type === type && !item.is_read
          ? { ...item, is_read: true, read_at: new Date().toISOString() }
          : item
      )
    );

    setNotificationCount((current) => ({
      ...current,
      [type]: 0,
    }));
  }

  async function markOneNotificationAsRead(notificationId) {
    if (!currentUserId || !notificationId) return;
    const readAt = new Date().toISOString();
    const { error } = await supabase
      .from("notifications")
      .update({ is_read: true, read_at: readAt })
      .eq("id", notificationId)
      .eq("user_id", currentUserId)
      .eq("is_read", false);
    if (error) {
      console.error("ERRO AO MARCAR NOTIFICACAO COMO LIDA:", error);
      return;
    }
    setNotifications((current) => current.map((item) => item.id === notificationId ? { ...item, is_read: true, read_at: readAt } : item));
    setNotificationCount((current) => {
      const item = notifications.find((entry) => entry.id === notificationId);
      if (!item || item.is_read || !Object.prototype.hasOwnProperty.call(current, item.type)) return current;
      return { ...current, [item.type]: Math.max(0, (current[item.type] || 0) - 1) };
    });
  }

  async function markAllNotificationsAsRead() {
    if (!currentUserId) return;
    const readAt = new Date().toISOString();
    const { error } = await supabase
      .from("notifications")
      .update({ is_read: true, read_at: readAt })
      .eq("user_id", currentUserId)
      .eq("is_read", false);
    if (error) {
      console.error("ERRO AO MARCAR TODAS AS NOTIFICACOES COMO LIDAS:", error);
      setMessage("Não foi possível marcar as notificações como lidas. Tente novamente.");
      return;
    }
    setNotifications((current) => current.map((item) => item.is_read ? item : { ...item, is_read: true, read_at: readAt }));
    setNotificationCount({ like: 0, message: 0, match: 0, boost: 0 });
  }

  function openNotificationCenter() {
    setMessage("");
    setNotificationFilter("all");
    setScreen("notifications");
  }

  async function activateNotification(notification) {
    if (!notification) return;
    if (!notification.is_read) await markOneNotificationAsRead(notification.id);
    if (notification.type === "like") {
      await handleOpenLikes();
    } else if (notification.type === "message") {
      await handleOpenConversations();
    } else if (notification.type === "match") {
      setLikesTab("conexoes");
      setScreen("likes");
      await loadMatchedProfiles();
    } else if (notification.type === "comment") {
      setScreen("home");
      setDiscoveryTab("feed");
      await loadMoonFeed();
    } else if (notification.type === "follow" && notification.actor_id) {
      const { data: followerProfile, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", notification.actor_id)
        .maybeSingle();
      if (error) console.error("ERRO AO ABRIR PERFIL DO NOVO SEGUIDOR:", error);
      if (followerProfile) await openProfileDetails(followerProfile);
      else setScreen("inside");
    } else {
      setScreen("inside");
    }
  }

  useEffect(() => {
    if (screen !== "likes" || likesTab !== "quemviu" || viewedProfiles.length === 0) return;
    const interval = window.setInterval(() => setStatusClock(Date.now()), 30000);
    return () => window.clearInterval(interval);
  }, [screen, likesTab, viewedProfiles.length]);

  useEffect(() => {
    if (!currentUserId) {
      setViewedProfiles([]);
      setProfileViewAccess(null);
      return;
    }

    let cancelled = false;

    const refreshProfileViews = async () => {
      const access = await loadProfileViewAccess();
      if (cancelled) return;
      if (access?.has_access) {
        await loadViewedProfiles();
      }
    };

    refreshProfileViews();

    const channel = supabase
      .channel(`moon-profile-views-${currentUserId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "profile_views",
          filter: `profile_id=eq.${currentUserId}`,
        },
        async () => {
          const access = await loadProfileViewAccess();
          if (access?.has_access) {
            await loadViewedProfiles();
          }
        }
      )
      .subscribe();

    return () => {
      cancelled = true;
      supabase.removeChannel(channel);
    };
  }, [currentUserId]);

  async function handleOpenLikes() {
    setMessage("");
    setScreen("likes");
    await markNotificationsAsRead("like");
    const access = await loadProfileViewAccess();
    await Promise.all([
      loadLikedProfiles(),
      loadMatchedProfiles(),
      access?.has_access ? loadViewedProfiles() : Promise.resolve(),
    ]);
  }

  async function handleOpenConversations() {
    setMessage("");
    setScreen("conversations");
    await markNotificationsAsRead("message");
    await loadConversations();
  }

  async function loadAbusiveApproachRestriction(userId = currentUserId) {
    if (!userId) {
      setAbusiveRestrictionUntil(null);
      return null;
    }

    setAbusiveRestrictionLoading(true);

    try {
      const { data, error } = await supabase
        .from("abusive_approach_events")
        .select("confirmed_at, status")
        .eq("user_id", userId)
        .eq("status", "confirmed")
        .not("confirmed_at", "is", null)
        .order("confirmed_at", { ascending: false })
        .limit(10);

      if (error) throw error;

      const now = Date.now();
      const activeRestriction = (data || [])
        .map((event) => {
          const confirmedAt = new Date(event.confirmed_at).getTime();
          return Number.isFinite(confirmedAt)
            ? confirmedAt + 24 * 60 * 60 * 1000
            : null;
        })
        .filter((until) => until && until > now)
        .sort((a, b) => b - a)[0] || null;

      setAbusiveRestrictionUntil(activeRestriction);
      return activeRestriction;
    } catch (error) {
      console.error("ERRO AO VERIFICAR RESTRIÇÃO DE ABORDAGEM ABUSIVA:", error);
      setAbusiveRestrictionUntil(null);
      return null;
    } finally {
      setAbusiveRestrictionLoading(false);
    }
  }

  function getAbusiveRestrictionMessage(until = abusiveRestrictionUntil) {
    if (!until) return "";

    const remainingMs = Math.max(0, until - Date.now());
    if (!remainingMs) return "";

    const totalMinutes = Math.ceil(remainingMs / (1000 * 60));
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    if (hours > 0) {
      return `Sua conta está com uma restrição temporária de abordagem. Tente novamente em ${hours}h${minutes ? ` ${minutes}min` : ""}.`;
    }

    return `Sua conta está com uma restrição temporária de abordagem. Tente novamente em ${Math.max(1, minutes)} min.`;
  }

  useEffect(() => {
    if (!currentUserId) {
      setAbusiveRestrictionUntil(null);
      return;
    }

    loadAbusiveApproachRestriction(currentUserId);

    const interval = window.setInterval(() => {
      loadAbusiveApproachRestriction(currentUserId);
    }, 60000);

    return () => window.clearInterval(interval);
  }, [currentUserId]);

  async function handleChat(profile, origin = "inside") {
    if (!profile?.id) return;

    const restrictionUntil = await loadAbusiveApproachRestriction(currentUserId);
    if (restrictionUntil && restrictionUntil > Date.now()) {
      setMessage(getAbusiveRestrictionMessage(restrictionUntil));
      return;
    }

    setMessage("");
    setChatLoading(true);

    try {
      const userId = currentUserId;
      if (!userId) throw new Error("Usuário não encontrado.");

      const firstUserId = userId < profile.id ? userId : profile.id;
      const secondUserId = userId < profile.id ? profile.id : userId;

      let { data: conversation, error } = await supabase
        .from("conversations")
        .select("*")
        .or(`and(user_one_id.eq.${firstUserId},user_two_id.eq.${secondUserId}),and(user_one_id.eq.${secondUserId},user_two_id.eq.${firstUserId})`)
        .maybeSingle();

      if (error) throw error;

      const relationshipBlocked = await isUserBlocked(profile.id, userId);

      if (relationshipBlocked && !conversation) {
        setMessage("ESTA CONTA ESTÁ INDISPONÍVEL");
        return;
      }

      // Apenas abrir o perfil/chat não cria uma conversa persistente.
      // A conversa será criada quando a primeira mensagem for enviada.
      const isNewConversation = !conversation;

      const commonConnections = getCommonConnections(profile);
      const icebreakerConnection = commonConnections[0] || null;

      setChatIcebreaker(
        isNewConversation && icebreakerConnection
          ? { connection: icebreakerConnection, question: getIcebreakerForConnection(icebreakerConnection) }
          : null
      );
      setChatConnection(icebreakerConnection || null);
      setChatFollowUpSuggestion(null);
      setChatDeepSuggestion(null);
      setCurrentUserId(userId);
      setChatOrigin(origin);
      setChatTarget(profile);
      setChatConversation(conversation);
      setChatBlocked(relationshipBlocked);
      setChatMessages([]);
      setChatUnreadDividerMessageId(null);
      setChatRevealedPhotoIds([]);
      setDismissedInsistenceWarningMessageIds([]);
      setChatText("");
      setChatReplyToMessage(null);
      setScreen("chat");
    } catch (error) {
      console.error("ERRO AO ABRIR CONVERSA:", error);
      setMessage(error.message || "Não foi possível abrir a conversa.");
    } finally {
      setChatLoading(false);
    }
  }

  async function toggleMoonMessageReaction(chatMessage) {
    if (!currentUserId || !chatConversation?.id || !chatMessage?.id || chatMessage.deleted_for_everyone) return;
    const existing = chatMessageReactions.find((reaction) => reaction.message_id === chatMessage.id && reaction.user_id === currentUserId && reaction.reaction === "moon");
    try {
      if (existing) {
        const { error } = await supabase.from("message_reactions").delete().eq("id", existing.id).eq("user_id", currentUserId);
        if (error) throw error;
        setChatMessageReactions((current) => current.filter((reaction) => reaction.id !== existing.id));
      } else {
        const { data, error } = await supabase.from("message_reactions").insert({ message_id: chatMessage.id, conversation_id: chatConversation.id, user_id: currentUserId, reaction: "moon" }).select("id, message_id, user_id, reaction").single();
        if (error) throw error;
        setChatMessageReactions((current) => [...current.filter((reaction) => !(reaction.message_id === chatMessage.id && reaction.user_id === currentUserId)), data]);
      }
    } catch (error) {
      console.error("ERRO AO REAGIR À MENSAGEM:", error);
      setMessage("Não foi possível reagir. Confira se o SQL de reações da MOON foi executado no Supabase.");
    }
  }

  function handleTogglePinnedConversation(conversationId) {
    if (!conversationId || !currentUserId) {
      return;
    }

    setPinnedConversationIds((currentIds) => {
      const isPinned = currentIds.includes(conversationId);
      const nextIds = isPinned
        ? currentIds.filter((id) => id !== conversationId)
        : [conversationId, ...currentIds];

      try {
        window.localStorage.setItem(
          `moon_pinned_conversations_${currentUserId}`,
          JSON.stringify(nextIds)
        );
      } catch (error) {
        console.error("ERRO AO SALVAR CONVERSA FIXADA:", error);
      }

      showToast({
        title: isPinned ? "Conversa desafixada" : "Conversa fixada",
        body: isPinned
          ? "A conversa voltou para a ordem normal."
          : "A conversa ficará no topo da lista.",
      });

      return nextIds;
    });
  }

  async function handleDeleteConversation(conversationId) {
    if (!conversationId) return;

    const confirmed = window.confirm(
      "Excluir esta conversa? Todas as mensagens desta conversa serão apagadas."
    );

    if (!confirmed) return;

    try {
      // Persist the removal from this user's list so it does not reappear
      // when the Conversations tab is reopened, even if RLS blocks DB deletion.
      const hiddenKey = `moon_hidden_conversations_${currentUserId}`;
      let hiddenIds = [];
      try {
        hiddenIds = JSON.parse(window.localStorage.getItem(hiddenKey) || "[]");
        if (!Array.isArray(hiddenIds)) hiddenIds = [];
      } catch {
        hiddenIds = [];
      }
      if (!hiddenIds.includes(conversationId)) hiddenIds.push(conversationId);
      window.localStorage.setItem(hiddenKey, JSON.stringify(hiddenIds));

      const { data: deletedRows, error } = await supabase
        .from("conversations")
        .delete()
        .eq("id", conversationId)
        .select("id");

      if (error) {
        console.warn("A CONVERSA FOI OCULTADA LOCALMENTE, MAS O SUPABASE NÃO CONFIRMOU A EXCLUSÃO:", error);
      } else if (!deletedRows || deletedRows.length === 0) {
        console.warn("A CONVERSA FOI OCULTADA LOCALMENTE, MAS A POLÍTICA DO SUPABASE NÃO CONFIRMOU A EXCLUSÃO DO REGISTRO.");
      }

      setConversations((current) =>
        current.filter((conversation) => conversation.id !== conversationId)
      );

      setPinnedConversationIds((currentIds) => {
        const nextIds = currentIds.filter((id) => id !== conversationId);
        try {
          window.localStorage.setItem(
            `moon_pinned_conversations_${currentUserId}`,
            JSON.stringify(nextIds)
          );
        } catch (error) {
          console.error("ERRO AO ATUALIZAR CONVERSAS FIXADAS:", error);
        }
        return nextIds;
      });

      if (chatConversation?.id === conversationId) {
        setChatTarget(null);
        setChatConversation(null);
        setChatBlocked(false);
        setChatMessages([]);
        setChatText("");
        setChatReplyToMessage(null);
      }

      showToast({
        title: "Conversa excluída",
        body: "A conversa foi removida.",
      });
    } catch (error) {
      console.error("ERRO AO EXCLUIR CONVERSA:", error);
      setMessage(
        error.message || "Não foi possível excluir a conversa."
      );
    }
  }

  async function handleDeleteMessageForEveryone(messageId) {
    if (!messageId || !currentUserId) {
      return;
    }

    const confirmed = window.confirm(
      "Excluir esta mensagem para todos?"
    );

    if (!confirmed) {
      return;
    }

    try {
      const { error } = await supabase
        .from("messages")
        .update({
          deleted_for_everyone: true,
          content: "Mensagem excluída.",
        })
        .eq("id", messageId)
        .eq("sender_id", currentUserId);

      if (error) {
        throw error;
      }

      setChatMessages((currentMessages) =>
        currentMessages.map((message) =>
          message.id === messageId
            ? {
                ...message,
                deleted_for_everyone: true,
                content: "Mensagem excluída.",
              }
            : message
        )
      );

      showToast({
        title: "Mensagem excluída",
        body: "A mensagem foi excluída para todos.",
      });
    } catch (error) {
      console.error(
        "ERRO AO EXCLUIR MENSAGEM PARA TODOS:",
        error
      );

      setMessage(
        error.message ||
        "Não foi possível excluir a mensagem."
      );
    }
  }

  function normalizeModerationText(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function messageMayBeOffensive(content) {
    const normalized = normalizeModerationText(content);
    if (!normalized) return false;

    const offensiveTerms = [
      "idiota",
      "idiot",
      "imbecil",
      "burro",
      "burra",
      "otario",
      "otaria",
      "babaca",
      "retardado",
      "retardada",
      "inutil",
      "lixo",
      "nojento",
      "nojenta",
      "vagabundo",
      "vagabunda",
      "viado",
      "bicha",
      "maricas",
      "gayzinho",
      "gayzinha",
      "puta",
      "puto",
      "filho da puta",
      "fdp",
      "vai se foder",
      "vai tomar no cu"
    ];

    return offensiveTerms.some((term) => {
      const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return new RegExp(`(^|\\s)${escaped}($|\\s)`, "i").test(normalized);
    });
  }

  function messageMayBeThreatening(content) {
    const normalized = normalizeModerationText(content);
    if (!normalized) return false;

    const threatPatterns = [
      "vou te matar",
      "vou matar voce",
      "vou acabar com voce",
      "vou acabar contigo",
      "vou te pegar",
      "vou te machucar",
      "vou te agredir",
      "vou bater em voce",
      "vou bater em ti",
      "vou te encontrar",
      "vou atrás de voce",
      "vou atras de voce",
      "vou expor voce",
      "vou expor voce para todo mundo",
      "vou divulgar suas fotos",
      "vou divulgar suas fotos intimas",
      "vou postar suas fotos",
      "vou postar suas fotos intimas",
      "vou vazar suas fotos",
      "vou vazar suas fotos intimas",
      "vou divulgar seu video",
      "vou divulgar seu vídeo",
      "vou vazar seu video",
      "vou vazar seu vídeo",
      "se voce nao fizer",
      "se você não fizer",
      "se voce nao me mandar",
      "se você não me mandar",
      "vou contar para todo mundo",
      "vou contar pra todo mundo",
      "vou mostrar para todo mundo",
      "vou mostrar pra todo mundo",
      "vou publicar suas fotos",
      "vou publicar seu video"
    ];

    return threatPatterns.some((term) => normalized.includes(normalizeModerationText(term)));
  }

  function dismissThreatMessageWarning(messageId) {
    if (!messageId) return;
    setDismissedThreatMessageIds((current) =>
      current.includes(messageId) ? current : [...current, messageId]
    );
  }

  function selectChatMessageForReply(chatMessage) {
    if (!chatMessage?.id) return;
    if (chatMessage.deleted_for_everyone) return;

    setChatReplyToMessage(chatMessage);
  }

  function cancelChatReply() {
    setChatReplyToMessage(null);
  }

  async function ensureChatInteractionAllowed() {
    if (!chatTarget?.id || !currentUserId) return false;

    if (chatConversation?.ended_by_interest_at) {
      setMessage("ESTA CONVERSA FOI ENCERRADA");
      return false;
    }

    const blocked = await isUserBlocked(chatTarget.id, currentUserId);
    if (blocked) {
      setChatBlocked(true);
      setMessage("ESTA CONTA ESTÁ INDISPONÍVEL");
      return false;
    }

    setChatBlocked(false);
    return true;
  }

  async function ensureChatConversationExists() {
    if (chatConversation?.id) return chatConversation;
    if (!currentUserId || !chatTarget?.id) {
      throw new Error("Não foi possível identificar esta conversa.");
    }

    const firstUserId = currentUserId < chatTarget.id ? currentUserId : chatTarget.id;
    const secondUserId = currentUserId < chatTarget.id ? chatTarget.id : currentUserId;
    const { data: existingConversation, error: lookupError } = await supabase
      .from("conversations")
      .select("*")
      .or(`and(user_one_id.eq.${firstUserId},user_two_id.eq.${secondUserId}),and(user_one_id.eq.${secondUserId},user_two_id.eq.${firstUserId})`)
      .maybeSingle();
    if (lookupError) throw lookupError;

    let activeConversation = existingConversation;
    if (!activeConversation) {
      const { data: createdConversation, error: createError } = await supabase
        .from("conversations")
        .insert({ user_one_id: firstUserId, user_two_id: secondUserId })
        .select()
        .single();
      if (createError) throw createError;
      activeConversation = createdConversation;
    }

    setChatConversation(activeConversation);
    try {
      const hiddenKey = `moon_hidden_conversations_${currentUserId}`;
      const hiddenIds = JSON.parse(window.localStorage.getItem(hiddenKey) || "[]");
      window.localStorage.setItem(hiddenKey, JSON.stringify(
        (Array.isArray(hiddenIds) ? hiddenIds : []).filter((id) => id !== activeConversation.id)
      ));
    } catch (storageError) {
      console.warn("NÃO FOI POSSÍVEL ATUALIZAR CONVERSAS OCULTAS:", storageError);
    }
    return activeConversation;
  }

  async function sendChatTextMessage(content) {
    if (!content || !chatTarget?.id || chatTextSendLockRef.current) return;
    chatTextSendLockRef.current = true;
    setChatTextSending(true);
    setChatText("");
    let sendSucceeded = false;

    try {
      if (!(await ensureChatInteractionAllowed())) return;
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        throw new Error("Usuário não encontrado.");
      }

      let activeConversation = chatConversation;
      if (!activeConversation?.id) {
        const firstUserId = user.id < chatTarget.id ? user.id : chatTarget.id;
        const secondUserId = user.id < chatTarget.id ? chatTarget.id : user.id;
        const { data: existingConversation, error: lookupError } = await supabase
          .from("conversations")
          .select("*")
          .or(`and(user_one_id.eq.${firstUserId},user_two_id.eq.${secondUserId}),and(user_one_id.eq.${secondUserId},user_two_id.eq.${firstUserId})`)
          .maybeSingle();
        if (lookupError) throw lookupError;

        if (existingConversation) {
          activeConversation = existingConversation;
        } else {
          const { data: newConversation, error: createError } = await supabase
            .from("conversations")
            .insert({ user_one_id: firstUserId, user_two_id: secondUserId })
            .select()
            .single();
          if (createError) throw createError;
          activeConversation = newConversation;
        }
        setChatConversation(activeConversation);
      }

      const restrictionUntil = await loadAbusiveApproachRestriction(user.id);
      if (restrictionUntil && restrictionUntil > Date.now()) {
        setMessage(getAbusiveRestrictionMessage(restrictionUntil));
        return;
      }

      const { data: insertedMessage, error } = await supabase
        .from("messages")
        .insert({
          conversation_id: activeConversation.id,
          sender_id: user.id,
          content,
          message_type: "text",
          reply_to_message_id: chatReplyToMessage?.id || null,
          source_story_id: chatSourceStoryId || null,
          source_context: chatSourceStoryId ? "connection_reply" : null,
        })
        .select("*")
        .single();

      if (error) {
        throw error;
      }
      sendSucceeded = true;

      if (insertedMessage?.id) await triggerMoonPush("message", insertedMessage.id);
      setChatSourceStoryId(null);

      setChatMessages((currentMessages) => {
        if (!insertedMessage || currentMessages.some((message) => message.id === insertedMessage.id)) {
          return currentMessages;
        }
        return [...currentMessages, insertedMessage];
      });

      try {
        const hiddenKey = `moon_hidden_conversations_${user.id}`;
        const hiddenIds = JSON.parse(window.localStorage.getItem(hiddenKey) || "[]");
        window.localStorage.setItem(hiddenKey, JSON.stringify(
          (Array.isArray(hiddenIds) ? hiddenIds : []).filter((id) => id !== activeConversation.id)
        ));
      } catch (storageError) {
        console.warn("NÃO FOI POSSÍVEL ATUALIZAR CONVERSAS OCULTAS:", storageError);
      }
      await loadConversations();

      setChatIcebreaker(null);
      setChatFollowUpSuggestion(null);
      setChatDeepSuggestion(null);
      setChatText("");
      setChatReplyToMessage(null);
      setOffensiveWarning(false);
      setOffensivePendingContent("");
      showToast({
        title: "Mensagem enviada",
        body: "Sua mensagem foi enviada.",
      });
    } catch (error) {
      console.error(
        "ERRO AO ENVIAR MENSAGEM:",
        error
      );

      setMessage(
        error.message ||
        "Não foi possível enviar a mensagem."
      );
    } finally {
      if (!sendSucceeded && !chatText.trim()) setChatText(content);
      chatTextSendLockRef.current = false;
      setChatTextSending(false);
    }
  }

  async function handleSendMessage(event) {
    event.preventDefault();

    const content = chatText.trim();

    if (!content || !chatTarget?.id) {
      return;
    }

    if (messageMayBeThreatening(content)) {
      setThreatPendingContent(content);
      setThreatWarning(true);
      return;
    }

    if (messageMayBeOffensive(content)) {
      setOffensivePendingContent(content);
      setOffensiveWarning(true);
      return;
    }

    await sendChatTextMessage(content);
  }

  async function handleSendOffensiveMessage() {
    const content = offensivePendingContent.trim();
    if (!content) {
      setOffensiveWarning(false);
      return;
    }

    await sendChatTextMessage(content);
  }

  function cancelThreatMessage() {
    setThreatWarning(false);
    setThreatPendingContent("");
    setChatText("");
  }

  useEffect(() => {
    setDismissedOffensiveMessageIds([]);
    setDismissedThreatMessageIds([]);
  }, [chatConversation?.id]);

  useEffect(() => {
    setDismissedIntimateMessageIds([]);
    setChatRevealedPhotoIds([]);
  }, [chatConversation?.id]);

  function dismissOffensiveMessageWarning(messageId) {
    if (!messageId) return;
    setDismissedOffensiveMessageIds((current) =>
      current.includes(messageId) ? current : [...current, messageId]
    );
  }

  function dismissInsistenceWarning(messageId) {
    if (!messageId) return;
    setDismissedInsistenceWarningMessageIds((current) =>
      current.includes(messageId) ? current : [...current, messageId]
    );
  }

  async function handleChatRefusal() {
    if (!chatConversation?.id || !currentUserId || chatConversation?.ended_by_interest_at) {
      return;
    }

    const confirmed = window.confirm(
      "Encerrar esta conversa? As mensagens antigas continuarão no histórico, mas nenhum dos dois poderá enviar novas mensagens."
    );

    if (!confirmed) return;

    try {
      const { data, error } = await supabase.rpc(
        "end_conversation_by_interest",
        {
          p_conversation_id: chatConversation.id,
        }
      );

      if (error) throw error;

      const endedConversation = Array.isArray(data) ? data[0] : data;

      if (!endedConversation?.id) {
        throw new Error("Não foi possível confirmar o encerramento da conversa.");
      }

      setChatConversation((current) =>
        current
          ? {
              ...current,
              ...(endedConversation || {}),
            }
          : current
      );
      setChatText("");
      setChatReplyToMessage(null);
      setChatTyping(false);
      setShowChatAttachMenu(false);
      setMessage("CONVERSA ENCERRADA");

      setConversations((currentConversations) =>
        currentConversations.map((conversation) =>
          conversation.id === chatConversation.id
            ? {
                ...conversation,
                ...(endedConversation || {}),
              }
            : conversation
        )
      );

      showToast({
        title: "Conversa encerrada",
        body: "Nenhum dos dois poderá enviar novas mensagens nesta conversa.",
      });
    } catch (error) {
      console.error("ERRO AO ENCERRAR CONVERSA:", error);
      setMessage(
        error.message || "Não foi possível encerrar a conversa."
      );
    }
  }

  function openContextualOffensiveReport(messageId, reason = "") {
    if (!chatTarget?.id) {
      setMessage("Não foi possível identificar a pessoa desta conversa.");
      return;
    }

    setReportTarget(chatTarget);
    setReportReason(reason);
    setReportDescription(
      messageId
        ? `Denúncia contextual relacionada à mensagem ${messageId}.`
        : "Denúncia contextual relacionada a uma mensagem recebida."
    );
    setContextualReportMessageId(messageId || null);
    setMessage("");
  }

  function openChatMediaPicker(mode) {
    if (abusiveRestrictionUntil && abusiveRestrictionUntil > Date.now()) {
      setMessage(getAbusiveRestrictionMessage());
      return;
    }

    setShowChatAttachMenu(false);
    setChatMediaMode(mode);

    if (mode === "video") {
      chatVideoInputRef.current?.click();
      return;
    }

    if (mode === "gallery") {
      chatGalleryInputRef.current?.click();
      return;
    }

    chatMediaInputRef.current?.click();
  }

  async function loadPrivateAlbums() {
    if (!currentUserId) return;
    setPrivateAlbumLoading(true);
    try {
      const { data, error } = await supabase.from("moon_private_albums").select("*, moon_private_album_media(id, storage_path, media_type, file_name, created_at)").eq("owner_id", currentUserId).order("created_at", { ascending: false });
      if (error) throw error;
      const albumsWithPreviews = await Promise.all((data || []).map(async (album) => {
        const mediaWithUrls = await Promise.all((album.moon_private_album_media || []).map(async (item) => {
          const { data: signed, error: signedError } = await supabase.storage.from("moon-private").createSignedUrl(item.storage_path, 60 * 10);
          if (signedError) console.warn("Não foi possível gerar prévia da mídia Private:", signedError);
          return { ...item, preview_url: signed?.signedUrl || null };
        }));
        return { ...album, moon_private_album_media: mediaWithUrls };
      }));
      setPrivateAlbums(albumsWithPreviews);
    } catch (error) {
      console.error("ERRO AO CARREGAR MOON PRIVATE:", error);
      setMessage("Não foi possível carregar seus álbuns. Verifique a configuração do MOON Private no Supabase.");
    } finally { setPrivateAlbumLoading(false); }
  }

  async function openPrivateVault() {
    setPrivateVaultOpen(true);
    setPrivateAlbumFiles([]);
    setPrivateAlbumName("");
    setPrivateAlbumEditing(null);
    setPrivateAlbumRemovedMedia([]);
    await loadPrivateAlbums();
  }

  function startEditingPrivateAlbum(album) {
    setPrivateAlbumEditing(album);
    setPrivateAlbumName(album.name || "");
    setPrivateAlbumFiles([]);
    setPrivateAlbumRemovedMedia([]);
  }

  function cancelEditingPrivateAlbum() {
    setPrivateAlbumEditing(null);
    setPrivateAlbumName("");
    setPrivateAlbumFiles([]);
    setPrivateAlbumRemovedMedia([]);
  }

  async function uploadPrivateAlbumFiles(albumId, files) {
    const rows = [];
    for (const file of files) {
      const isImage = file.type.startsWith("image/");
      const isVideo = file.type.startsWith("video/");
      if (!isImage && !isVideo) continue;
      if (file.size > (isVideo ? 50 : 15) * 1024 * 1024) throw new Error(`${file.name}: limite de ${isVideo ? "50 MB" : "15 MB"} excedido.`);
      const ext = file.name.split(".").pop()?.toLowerCase() || (isVideo ? "mp4" : "jpg");
      const path = `${currentUserId}/${albumId}/${crypto.randomUUID()}.${ext}`;
      const { error: uploadError } = await supabase.storage.from("moon-private").upload(path, file, { contentType: file.type, upsert: false });
      if (uploadError) throw uploadError;
      rows.push({ album_id: albumId, owner_id: currentUserId, storage_path: path, media_type: isVideo ? "video" : "image", file_name: file.name });
    }
    if (rows.length) {
      const { error } = await supabase.from("moon_private_album_media").insert(rows);
      if (error) throw error;
    }
  }

  async function savePrivateAlbum() {
    if (!currentUserId || !privateAlbumName.trim() || (!privateAlbumFiles.length && !privateAlbumEditing)) {
      setMessage("Dê um nome ao álbum e selecione pelo menos uma foto ou vídeo."); return;
    }
    if (!privateAlbumEditing && privateAlbums.length >= 3) { setMessage("Você já atingiu o limite de 3 álbuns Private."); return; }
    setPrivateAlbumSaving(true);
    try {
      let albumId = privateAlbumEditing?.id;
      if (privateAlbumEditing) {
        const { error } = await supabase.from("moon_private_albums").update({ name: privateAlbumName.trim(), updated_at: new Date().toISOString() }).eq("id", albumId).eq("owner_id", currentUserId);
        if (error) throw error;
        const removed = (privateAlbumEditing.moon_private_album_media || []).filter((item) => privateAlbumRemovedMedia.includes(item.id));
        if (removed.length) {
          const { data: deletedRows, error: deleteError } = await supabase.from("moon_private_album_media").delete().in("id", removed.map((item) => item.id)).eq("album_id", albumId).eq("owner_id", currentUserId).select("id, storage_path");
          if (deleteError) throw deleteError;
          if (!deletedRows || deletedRows.length !== removed.length) throw new Error("Não foi possível remover todas as mídias. Verifique as permissões de exclusão no Supabase.");
          const paths = deletedRows.map((item) => item.storage_path).filter(Boolean);
          if (paths.length) {
            const { error: storageError } = await supabase.storage.from("moon-private").remove(paths);
            if (storageError) console.warn("Mídia removida do álbum, mas houve falha ao limpar o arquivo do Storage:", storageError);
          }
        }
      } else {
        const { data: album, error } = await supabase.from("moon_private_albums").insert({ owner_id: currentUserId, name: privateAlbumName.trim() }).select("*").single();
        if (error) throw error;
        albumId = album.id;
      }
      if (privateAlbumFiles.length) await uploadPrivateAlbumFiles(albumId, privateAlbumFiles);
      setPrivateAlbumName(""); setPrivateAlbumFiles([]); setPrivateAlbumEditing(null); setPrivateAlbumRemovedMedia([]);
      await loadPrivateAlbums();
      showToast({ title: privateAlbumEditing ? "Álbum atualizado" : "Álbum criado", body: privateAlbumEditing ? "Suas alterações foram salvas." : "Seu álbum está guardado no MOON Private." });
    } catch (error) {
      console.error("ERRO AO SALVAR ÁLBUM PRIVATE:", error);
      setMessage(error.message || "Não foi possível salvar o álbum.");
    } finally { setPrivateAlbumSaving(false); }
  }

  async function sendPrivateAlbum(album) {
    if (!chatTarget?.id || !currentUserId || chatConversation?.ended_by_interest_at) return;
    if (!(await ensureChatInteractionAllowed())) return;
    setPrivateAlbumSaving(true);
    try {
      const activeConversation = await ensureChatConversationExists();
      const { data: share, error: shareError } = await supabase.from("moon_private_album_shares").insert({ album_id: album.id, conversation_id: activeConversation.id, sender_id: currentUserId, recipient_id: chatTarget.id }).select("id").single();
      if (shareError) throw shareError;
      const { data: insertedMessage, error } = await supabase.from("messages").insert({ conversation_id: activeConversation.id, sender_id: currentUserId, content: `Álbum Private: ${album.name}`, message_type: "private_album", media_url: share.id }).select("*").single();
      if (error) { await supabase.from("moon_private_album_shares").delete().eq("id", share.id); throw error; }
      if (insertedMessage?.id) await triggerMoonPush("message", insertedMessage.id);
      setChatMessages((current) => [...current, { ...insertedMessage, private_album_name: album.name, private_album_count: album.moon_private_album_media?.length || 0 }]);
      setPrivateVaultOpen(false);
      showToast({ title: "Álbum enviado", body: "Seu álbum foi compartilhado nesta conversa." });
    } catch (error) {
      console.error("ERRO AO COMPARTILHAR ÁLBUM:", error);
      setMessage(error.message || "Não foi possível compartilhar este álbum.");
    } finally { setPrivateAlbumSaving(false); }
  }

  async function openSharedPrivateAlbum(chatMessage) {
    setPrivateAlbumViewerLoading(true); setPrivateAlbumViewer({ name: chatMessage.private_album_name || (chatMessage.content || "Álbum Private").replace("Álbum Private: ", "") });
    try {
      const { data: share, error: shareError } = await supabase.from("moon_private_album_shares").select("id, album_id, sender_id, recipient_id, moon_private_albums(id, name, moon_private_album_media(id, storage_path, media_type))").eq("id", chatMessage.media_url).single();
      if (shareError) throw shareError;
      if (share.sender_id !== currentUserId && share.recipient_id !== currentUserId) throw new Error("Você não tem acesso a este álbum.");
      const media = share.moon_private_albums?.moon_private_album_media || [];
      const urls = await Promise.all(media.map(async (item) => {
        const { data, error } = await supabase.storage.from("moon-private").createSignedUrl(item.storage_path, 60 * 10);
        if (error) throw error;
        return { ...item, url: data.signedUrl };
      }));
      setPrivateAlbumViewer({ name: share.moon_private_albums?.name || "Álbum Private" }); setPrivateAlbumViewerUrls(urls);
    } catch (error) { console.error("ERRO AO ABRIR ÁLBUM PRIVATE:", error); setMessage(error.message || "Não foi possível abrir este álbum."); setPrivateAlbumViewer(null); }
    finally { setPrivateAlbumViewerLoading(false); }
  }

  async function handleChatMediaChange(event) {
    const file = event.target.files?.[0];
    const mode = chatMediaMode;

    if (!file || !chatTarget?.id || !currentUserId) {
      event.target.value = "";
      return;
    }

    const isImage = file.type.startsWith("image/");
    const isVideo = file.type.startsWith("video/");

    if (!isImage && !isVideo) {
      setMessage("Escolha uma foto ou vídeo.");
      event.target.value = "";
      return;
    }

    if (mode === "camera" && !isImage) {
      setMessage("A câmera rápida aceita fotos.");
      event.target.value = "";
      return;
    }

    if (mode === "video" && !isVideo) {
      setMessage("Escolha um vídeo para enviar.");
      event.target.value = "";
      return;
    }

    const maxSize = isVideo ? 50 * 1024 * 1024 : 15 * 1024 * 1024;

    if (file.size > maxSize) {
      setMessage(
        isVideo
          ? "O vídeo deve ter no máximo 50 MB."
          : "A foto deve ter no máximo 15 MB."
      );
      event.target.value = "";
      return;
    }

    if (!(await ensureChatInteractionAllowed())) {
      event.target.value = "";
      return;
    }

    setChatMediaLoading(true);
    setMessage("");

    try {
      const activeConversation = await ensureChatConversationExists();
      const extension =
        file.name.split(".").pop()?.toLowerCase() ||
        (isVideo ? "mp4" : "jpg");
      const fileName = `${crypto.randomUUID()}.${extension}`;
      const filePath = `${currentUserId}/${activeConversation.id}/${fileName}`;
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString();

      const { error: uploadError } = await supabase.storage
        .from("chat-media")
        .upload(filePath, file, {
          contentType: file.type,
          upsert: false,
        });

      if (uploadError) throw uploadError;

      const { data: insertedMessage, error } = await supabase
        .from("messages")
        .insert({
          conversation_id: activeConversation.id,
          sender_id: currentUserId,
          content: file.name,
          message_type: isVideo ? "video" : "image",
          media_url: filePath,
          media_expires_at: expiresAt,
          is_intimate: chatMediaIntimate,
        })
        .select("*")
        .single();

      if (error) {
        await supabase.storage.from("chat-media").remove([filePath]);
        throw error;
      }

      if (insertedMessage?.id) await triggerMoonPush("message", insertedMessage.id);
      setChatSourceStoryId(null);

      const [hydratedMessage] = await hydrateChatMessages([insertedMessage]);

      setChatMessages((currentMessages) => {
        if (!hydratedMessage || currentMessages.some((item) => item.id === hydratedMessage.id)) {
          return currentMessages;
        }
        return [...currentMessages, hydratedMessage];
      });

      showToast({
        title: isVideo ? "Vídeo enviado" : "Foto enviada",
        body: "Esta mídia ficará disponível por 10 minutos.",
      });
    } catch (error) {
      console.error("ERRO AO ENVIAR MÍDIA DA CONVERSA:", error);
      setMessage(
        error.message ||
        "Não foi possível enviar a mídia."
      );
    } finally {
      setChatMediaLoading(false);
      setChatMediaMode(null);
      setChatMediaIntimate(false);
      event.target.value = "";
    }
  }

  async function handleSendLocation() {
    if (!currentUserId || !chatTarget?.id) return;

    setShowChatAttachMenu(false);
    setMessage("");

    if (!(await ensureChatInteractionAllowed())) {
      return;
    }

    if (!navigator.geolocation) {
      setMessage("Seu dispositivo não oferece localização pelo navegador.");
      return;
    }

    try {
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 0,
        });
      });

      const activeConversation = await ensureChatConversationExists();
      const { latitude, longitude } = position.coords;

      const { data: insertedMessage, error } = await supabase
        .from("messages")
        .insert({
          conversation_id: activeConversation.id,
          sender_id: currentUserId,
          content: "Localização compartilhada",
          message_type: "location",
          latitude,
          longitude,
        })
        .select("*")
        .single();

      if (error) throw error;

      if (insertedMessage?.id) await triggerMoonPush("message", insertedMessage.id);
      setChatSourceStoryId(null);

      setChatMessages((currentMessages) => {
        if (!insertedMessage || currentMessages.some((item) => item.id === insertedMessage.id)) {
          return currentMessages;
        }
        return [...currentMessages, insertedMessage];
      });

      showToast({
        title: "Localização enviada",
        body: "Sua localização atual foi compartilhada na conversa.",
      });
    } catch (error) {
      console.error("ERRO AO ENVIAR LOCALIZAÇÃO:", error);
      const code = error?.code;
      setMessage(
        code === 1
          ? "Permissão de localização negada."
          : code === 2
            ? "Não foi possível encontrar sua localização."
            : code === 3
              ? "A localização demorou demais para responder."
              : error.message || "Não foi possível enviar a localização."
      );
    }
  }

  function handlePhotoChange(
    event
  ) {
    const file =
      event.target.files?.[0];

    if (!file) {
      return;
    }

    if (
      photos.length >= 3
    ) {
      setMessage(
        "Você já possui 3 fotos."
      );

      return;
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (
      !allowedTypes.includes(
        file.type
      )
    ) {
      setMessage(
        "Escolha uma imagem JPG, PNG ou WEBP."
      );

      return;
    }

    if (
      file.size >
      10 * 1024 * 1024
    ) {
      setMessage(
        "A foto deve ter no máximo 10 MB."
      );

      return;
    }

    setPhotoFile(file);
    setMessage("");
  }

  async function handlePhotoUpload() {
    if (!photoFile) {
      setMessage(
        "Escolha uma foto primeiro."
      );

      return;
    }

    if (
      photos.length >= 3
    ) {
      setMessage(
        "Você já possui 3 fotos."
      );

      return;
    }

    setPhotoLoading(true);
    setMessage("");

    try {
      const {
        data: {
          user,
        },
      } =
        await supabase.auth.getUser();

      if (!user) {
        throw new Error(
          "Usuário não encontrado."
        );
      }

      const fileExtension =
        photoFile.name
          .split(".")
          .pop()
          ?.toLowerCase() ||
        "jpg";

      const fileName =
        `${crypto.randomUUID()}.${fileExtension}`;

      const filePath =
        `${user.id}/${fileName}`;

      const {
        error: uploadError,
      } =
        await supabase.storage
          .from(
            "profile-photos"
          )
          .upload(
            filePath,
            photoFile,
            {
              contentType:
                photoFile.type,
              upsert: false,
            }
          );

      if (uploadError) {
        throw uploadError;
      }

      const isFirstPhoto =
        photos.length === 0;

      const {
        error:
          photoDatabaseError,
      } =
        await supabase
          .from(
            "profile_photos"
          )
          .insert({
            user_id:
              user.id,
            storage_path:
              filePath,
            is_primary:
              isFirstPhoto,
          });

      if (
        photoDatabaseError
      ) {
        throw photoDatabaseError;
      }

      setPhotoFile(null);

      await loadPhotos(
        user.id
      );

      setMessage(
        "Foto adicionada com sucesso!"
      );

    } catch (error) {
      console.error(
        "ERRO AO ENVIAR FOTO:",
        error
      );

      setMessage(
        error.message ||
        "Não foi possível enviar a foto."
      );
    } finally {
      setPhotoLoading(
        false
      );
    }
  }

  async function handleSetPrimary(
    photoId
  ) {
    setPhotoLoading(true);
    setMessage("");

    try {
      const {
        data: {
          user,
        },
      } =
        await supabase.auth.getUser();

      if (!user) {
        throw new Error(
          "Usuário não encontrado."
        );
      }

      await supabase
        .from(
          "profile_photos"
        )
        .update({
          is_primary:
            false,
        })
        .eq(
          "user_id",
          user.id
        );

      const {
        error,
      } =
        await supabase
          .from(
            "profile_photos"
          )
          .update({
            is_primary:
              true,
          })
          .eq(
            "id",
            photoId
          )
          .eq(
            "user_id",
            user.id
          );

      if (error) {
        throw error;
      }

      await loadPhotos(
        user.id
      );

      setMessage(
        "Foto principal atualizada!"
      );

    } catch (error) {
      console.error(
        "ERRO AO DEFINIR FOTO PRINCIPAL:",
        error
      );

      setMessage(
        error.message ||
        "Não foi possível definir a foto principal."
      );
    } finally {
      setPhotoLoading(
        false
      );
    }
  }

  async function handleDeletePhoto(
    photo
  ) {
    if (
      photos.length === 1
    ) {
      setMessage(
        "Você precisa manter pelo menos uma foto."
      );

      return;
    }

    const confirmDelete =
      window.confirm(
        "Deseja realmente excluir esta foto?"
      );

    if (!confirmDelete) {
      return;
    }

    setPhotoLoading(true);
    setMessage("");

    try {
      const {
        data: {
          user,
        },
      } =
        await supabase.auth.getUser();

      if (!user) {
        throw new Error(
          "Usuário não encontrado."
        );
      }

      const {
        error: storageError,
      } =
        await supabase.storage
          .from(
            "profile-photos"
          )
          .remove([
            photo.storage_path,
          ]);

      if (storageError) {
        throw storageError;
      }

      const {
        error:
          databaseError,
      } =
        await supabase
          .from(
            "profile_photos"
          )
          .delete()
          .eq(
            "id",
            photo.id
          )
          .eq(
            "user_id",
            user.id
          );

      if (databaseError) {
        throw databaseError;
      }

      await loadPhotos(
        user.id
      );

      setMessage(
        "Foto excluída."
      );

    } catch (error) {
      console.error(
        "ERRO AO EXCLUIR FOTO:",
        error
      );

      setMessage(
        error.message ||
        "Não foi possível excluir a foto."
      );
    } finally {
      setPhotoLoading(
        false
      );
    }
  }

  async function handleSignupLocation() {
    setMessage("");

    if (!window.isSecureContext) {
      setMessage("A localização precisa de uma conexão segura (HTTPS). Abra https://moonsite.com.br diretamente no navegador.");
      return;
    }

    if (!navigator.geolocation) {
      setMessage("Este navegador não disponibiliza localização. Copie o endereço do MOON e abra no Chrome ou Safari, fora do Instagram.");
      return;
    }

    setLocationLoading(true);

    const getPosition = (options) =>
      new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, options);
      });

    try {
      let position;

      try {
        // Primeira tentativa: localização aproximada, geralmente mais rápida em navegadores internos.
        position = await getPosition({
          enableHighAccuracy: false,
          timeout: 15000,
          maximumAge: 120000,
        });
      } catch (firstError) {
        // Permissão negada não melhora com uma segunda tentativa.
        if (firstError?.code === 1) throw firstError;

        // Segunda tentativa: solicita uma posição mais precisa e dá mais tempo ao GPS.
        position = await getPosition({
          enableHighAccuracy: true,
          timeout: 25000,
          maximumAge: 0,
        });
      }

      const latitude = position?.coords?.latitude;
      const longitude = position?.coords?.longitude;

      if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
        throw new Error("O navegador retornou uma localização inválida. Tente novamente.");
      }

      setSignupLocation({ latitude, longitude });
      setUserLocation({ latitude, longitude });
      setLocationSaved(true);
      setMessage("");
      setScreen("register");
    } catch (error) {
      console.error("ERRO NA LOCALIZAÇÃO OBRIGATÓRIA DO CADASTRO:", error);

      const insideInstagram = /Instagram/i.test(navigator.userAgent);

      if (error?.code === 1) {
        setMessage(
          insideInstagram
            ? "O acesso à localização foi bloqueado. Abra o menu do Instagram e escolha “Abrir no navegador”. Depois, permita a localização para o site MOON."
            : "A permissão de localização foi negada. Nas configurações do navegador, permita que moonsite.com.br acesse sua localização e tente novamente."
        );
      } else if (error?.code === 2) {
        setMessage(
          insideInstagram
            ? "O Instagram não conseguiu obter o GPS deste aparelho. Abra moonsite.com.br diretamente no Chrome e tente novamente, com a localização do celular ativada."
            : "Não foi possível obter o sinal de localização. Ative a localização do celular, confira a permissão do navegador e tente novamente."
        );
      } else if (error?.code === 3) {
        setMessage(
          insideInstagram
            ? "A localização demorou para responder. Para continuar, abra moonsite.com.br diretamente no Chrome, fora do Instagram, e tente novamente."
            : "A localização demorou para responder. Tente novamente em alguns segundos, com o GPS ativado."
        );
      } else {
        setMessage(error?.message || "Não foi possível obter sua localização. Abra o MOON no Chrome ou Safari e tente novamente.");
      }
    } finally {
      setLocationLoading(false);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    const normalizedName = (form.name || "").trim();
    const normalizedEmail = (form.email || "").trim().toLowerCase();

    if (!normalizedName) {
      setMessage("Escolha um nome de usuário.");
      return;
    }
    if (normalizedName.length > 8) {
      setMessage("O nome de usuário pode ter no máximo 8 caracteres.");
      return;
    }
    if (!normalizedEmail) {
      setMessage("Informe seu e-mail.");
      return;
    }
    if (!form.password || form.password.length < 6) {
      setMessage("A senha deve ter pelo menos 6 caracteres.");
      return;
    }
    if (!form.terms) {
      setMessage("Aceite os Termos e a Política de Privacidade.");
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email: normalizedEmail,
        password: form.password,
      });
      if (error) throw error;
      if (!data.user) throw new Error("Não foi possível criar a conta.");

      const { error: profileError } = await supabase.from("profiles").insert({
        id: data.user.id,
        name: normalizedName,
        last_active_at: new Date().toISOString(),
      });
      if (profileError) throw profileError;

      setCurrentUserId(data.user.id);
      setProfileDisplayName(normalizedName);
      setProfileOriginalName(normalizedName);
      setProfileBirthDate("");
      setProfileOnboarding(false);
      setProfileEditMode(false);
      setForm({ name: "", birthDate: "", email: "", password: "", instagram_username: "", terms: false });
      setScreen("profile");
      setShowAccountWelcomePanel(true);
      showToast({
        title: "BEM-VINDO À MOON",
        body: "Sua conta está criada. Agora você pode personalizar seu perfil.",
        duration: 5200,
      });
      await loadProfile(data.user.id);
      setTimeout(() => {
        showToast({
          title: "ATIVE AS NOTIFICAÇÕES",
          body: "Receba avisos de mensagens, curtidas e novas conexões.",
          duration: 5200,
        });
      }, 1800);
    } catch (error) {
      console.error("ERRO NO CADASTRO:", error);
      setMessage(error.message || "Não foi possível criar sua conta.");
      showToast({ title: "NÃO FOI POSSÍVEL CRIAR A CONTA", body: error.message || "Confira os dados e tente novamente." });
    } finally {
      setLoading(false);
    }
  }

  async function handleForgotPassword() {
    if (forgotPasswordLoading) return;

    const email = loginForm.email.trim();

    if (!email) {
      setMessage("Digite seu e-mail para recuperar a senha.");
      return;
    }

    setForgotPasswordLoading(true);
    setMessage("");

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin,
      });

      if (error) {
        throw error;
      }

      setMessage("Enviamos um link para redefinir sua senha. Verifique seu e-mail.");
    } catch (error) {
      console.error("ERRO AO RECUPERAR SENHA:", error);
      setMessage(error.message || "Não foi possível enviar o link de recuperação.");
    } finally {
      setForgotPasswordLoading(false);
    }
  }

  async function handleResetPassword() {
    if (resetPasswordLoading) return;

    const newPassword = resetPasswordForm.newPassword;
    const confirmPassword = resetPasswordForm.confirmPassword;

    if (!newPassword || !confirmPassword) {
      setMessage("Preencha os dois campos da nova senha.");
      return;
    }

    if (newPassword.length < 8) {
      setMessage("A nova senha deve ter pelo menos 8 caracteres.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage("A confirmação da nova senha não confere.");
      return;
    }

    setResetPasswordLoading(true);
    setMessage("");

    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) {
        throw error;
      }

      setResetPasswordForm({
        newPassword: "",
        confirmPassword: "",
      });
      await supabase.auth.signOut();
      setScreen("login");
      setMessage("Senha redefinida com sucesso. Você já pode entrar novamente.");
    } catch (error) {
      console.error("ERRO AO REDEFINIR SENHA:", error);
      setMessage(error.message || "Não foi possível redefinir sua senha.");
    } finally {
      setResetPasswordLoading(false);
    }
  }

  async function handleLogin(
    event
  ) {
    event.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const {
        data,
        error,
      } =
        await supabase.auth
          .signInWithPassword({
            email:
              loginForm.email,
            password:
              loginForm.password,
          });

      if (error) {
        throw error;
      }

      await loadProfile(
        data.user.id
      );

      let organizerOnboardingPending = false;
      try { organizerOnboardingPending = window.localStorage.getItem("moon_organizer_onboarding_pending") === "true"; } catch {}
      if (organizerOnboardingPending) {
        setScreen("organizerSubscription");
        setOrganizerActionStatus("");
      }

      setLoginForm({
        email: "",
        password: "",
      });

    } catch (error) {
      console.error(
        "ERRO NO LOGIN:",
        error
      );

      setMessage(
        error.message ||
        "E-mail ou senha incorretos."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleProfileSubmit(
    event
  ) {
    event.preventDefault();

    setMessage("");

    // A localização é opcional. O perfil pode ser concluído sem GPS e atualizado depois.

    // Foto opcional: o usuário pode concluir o perfil e adicionar imagens depois.

    const normalizedName = profileDisplayName.trim();
    if (!normalizedName) {
      setMessage("Informe seu nome.");
      return;
    }

    const birthDateAge = calculateAge(profileBirthDate);
    if (!profileBirthDate || !Number.isInteger(birthDateAge) || birthDateAge < 18) {
      setMessage("Informe sua data de nascimento verdadeira. Você precisa ter 18 anos ou mais para usar a MOON.");
      return;
    }

    if (!profileForm.gender) {
      setMessage("Selecione sua identidade de gênero.");
      return;
    }

    if (!profileForm.sexuality) {
      setMessage("Selecione sua sexualidade.");
      return;
    }

    if (!profileForm.position) {
      setMessage("Selecione sua posição.");
      return;
    }

    if (!profileForm.availability) {
      setMessage("Selecione sua disponibilidade.");
      return;
    }

    if (!Array.isArray(profileForm.intention) || profileForm.intention.length === 0) {
      setMessage("Selecione pelo menos uma intenção.");
      return;
    }

    if (!Array.isArray(profileForm.relationship) || profileForm.relationship.length === 0) {
      setMessage("Selecione seu tipo de relacionamento.");
      return;
    }

    if (normalizedName.length > 8) {
      setMessage("O nome pode ter no máximo 8 caracteres.");
      return;
    }

    setLoading(true);

    try {
      const {
        data: {
          user,
        },
      } =
        await supabase.auth.getUser();

      if (!user) {
        throw new Error(
          "Usuário não encontrado."
        );
      }

      const {
        error,
      } =
        await supabase
          .from("profiles")
          .update({
            ...(profileDisplayName.trim() !== profileOriginalName.trim()
              ? { name: profileDisplayName.trim() }
              : {}),
            birth_date: profileBirthDate,
            bio:
              profileForm.bio,
            gender:
              profileForm.gender,
            sexuality:
              profileForm.sexuality,
            position:
              profileForm.position,
            availability:
              profileForm.availability,
            profession:
              profileForm.profession,
            education:
              profileForm.education,
            intention:
              profileForm.intention,
            habits:
              profileForm.habits,
            hobbies:
              profileForm.hobbies,
            personality:
              profileForm.personality,
            relationship:
              profileForm.relationship,
            interests:
              profileForm.interests,
            languages:
              profileForm.languages,
            instagram_username:
              (profileForm.instagram_username || "").trim().replace(/^@+/, ""),
            last_active_at:
              new Date().toISOString(),
            updated_at:
              new Date().toISOString(),
          })
          .eq(
            "id",
            user.id
          );

      if (error) {
        throw error;
      }

      if (profileDisplayName.trim() !== profileOriginalName.trim()) {
        const changedAt = new Date().toISOString();
        setProfileOriginalName(profileDisplayName.trim());
        setProfileNameChangedAt(changedAt);
      }

      setProfileOnboarding(false);
      setProfileEditMode(false);
      setScreen("profile");
      showToast({
        title: "PERFIL ATUALIZADO",
        body: "Suas alterações foram salvas com sucesso.",
      });

      await loadNearbyProfiles(
        userLocation.latitude,
        userLocation.longitude
      );

      setMessage("");

    } catch (error) {
      console.error(
        "ERRO AO SALVAR PERFIL:",
        error
      );

      setMessage(
        error.message ||
        "Não foi possível salvar seu perfil."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteAccount() {
    if (deleteAccountLoading) return;

    setDeleteAccountLoading(true);
    setDeleteAccountFeedback("");
    setMessage("");

    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const accessToken = sessionData?.session?.access_token;

      if (!accessToken) {
        throw new Error("Sua sessão expirou. Entre novamente para excluir a conta.");
      }

      const { data, error } = await supabase.functions.invoke("delete-account", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        body: {},
      });

      if (error) {
        let detail = error.message || "Falha na função delete-account.";
        try {
          const context = error.context;
          if (context && typeof context.json === "function") {
            const responseBody = await context.json();
            detail = responseBody?.error || responseBody?.message || detail;
          }
        } catch {
          // Mantém a mensagem original quando a resposta não for JSON.
        }
        throw new Error(detail);
      }
      if (data?.error) throw new Error(data.error);
      if (data?.success === false) throw new Error(data?.message || "O servidor não confirmou a exclusão da conta.");

      await supabase.auth.signOut();

      setDeleteAccountOpen(false);
      setDeleteAccountFeedback("");
      setScreen("landing");
      setAgeVerified(false);
      setMessage("");
      setPhotos([]);
      setPhotoFile(null);
      setLocationSaved(false);
      setUserLocation({ latitude: null, longitude: null });
      setNearbyProfiles([]);
      setCurrentUserId(null);
      setConversations([]);
      setLikedProfiles([]);
      setChatTarget(null);
      setChatConversation(null);
      setChatMessages([]);
      setChatText("");
    } catch (error) {
      console.error("ERRO AO EXCLUIR CONTA:", error);
      const errorMessage = error?.message || "Não foi possível excluir sua conta.";
      setDeleteAccountFeedback(errorMessage);
    } finally {
      setDeleteAccountLoading(false);
    }
  }

  async function handleChangePassword() {
    if (changePasswordLoading) return;

    const currentPassword = changePasswordForm.currentPassword;
    const newPassword = changePasswordForm.newPassword;
    const confirmPassword = changePasswordForm.confirmPassword;

    setChangePasswordFeedback("");
    setMessage("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setChangePasswordFeedback("Preencha todos os campos da senha.");
      return;
    }

    if (newPassword.length < 8) {
      setChangePasswordFeedback("A nova senha deve ter pelo menos 8 caracteres.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setChangePasswordFeedback("A confirmação da nova senha não confere.");
      return;
    }

    setChangePasswordLoading(true);

    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();

      if (userError || !user?.email) {
        throw new Error("Não foi possível identificar sua conta.");
      }

      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: user.email,
        password: currentPassword,
      });

      if (signInError) {
        throw new Error("A senha atual está incorreta.");
      }

      const { error: updateError } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (updateError) throw updateError;

      setChangePasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      setChangePasswordOpen(false);
      setChangePasswordFeedback("");
      setMessage("Senha alterada com sucesso.");
    } catch (error) {
      console.error("ERRO AO ALTERAR SENHA:", error);
      setChangePasswordFeedback(error?.message || "Não foi possível alterar sua senha.");
    } finally {
      setChangePasswordLoading(false);
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();

    setScreen("landing");
    setAgeVerified(false);
    setMessage("");
    setPhotos([]);
    setPhotoFile(null);
    setLocationSaved(false);

    setUserLocation({
      latitude: null,
      longitude: null,
    });

    setNearbyProfiles([]);
    setCurrentUserId(null);
    setConversations([]);
    setLikedProfiles([]);
    setChatTarget(null);
    setChatConversation(null);
    setChatMessages([]);
    setChatText("");
  }

  const filteredMapProfiles = mapProfiles.filter((profile) => {
    const age = calculateAge(profile.birth_date);
    const matchesAge =
      !profile.birth_date ||
      (Number.isFinite(age) && age >= minAge && age <= maxAge);
    const matchesIdentity =
      identityFilter.length === 0 || profile.gender === identityFilter[0];
    const matchesSexuality =
      sexualityFilter.length === 0 || profile.sexuality === sexualityFilter[0];
    const matchesPosition =
      positionFilter.length === 0 || profile.position === positionFilter[0];
    const matchesAvailability =
      availabilityFilter.length === 0 || profile.availability === availabilityFilter[0];
    return matchesAge && matchesIdentity && matchesSexuality && matchesPosition && matchesAvailability;
  });

const filteredConversations = conversations
        .map((conversation) => ({
          ...conversation,
          distanceKm: getConversationDistance(conversation.profile),
        }))
        .filter((conversation) => {
          if (conversationFilter === "unread") {
            return conversation.unreadCount > 0;
          }

          if (conversationFilter === "online") {
            const status = getOnlineStatus(
              conversation.profile?.last_active_at
            );
            return status === "ATIVO AGORA";
          }

          return true;
        })
        .sort((a, b) => {
          const aPinned = pinnedConversationIds.includes(a.id);
          const bPinned = pinnedConversationIds.includes(b.id);

          if (aPinned !== bPinned) {
            return aPinned ? -1 : 1;
          }

          if (conversationFilter === "distance") {
            const aDistance =
              a.distanceKm === null ? Number.POSITIVE_INFINITY : a.distanceKm;
            const bDistance =
              b.distanceKm === null ? Number.POSITIVE_INFINITY : b.distanceKm;
            return aDistance - bDistance;
          }

          const aTime = a.lastMessage?.created_at
            ? new Date(a.lastMessage.created_at).getTime()
            : new Date(a.created_at || 0).getTime();
          const bTime = b.lastMessage?.created_at
            ? new Date(b.lastMessage.created_at).getTime()
            : new Date(b.created_at || 0).getTime();

          return bTime - aTime;
        });

  async function markCurrentUserActive(userId) {
    if (!userId) return;
    try {
      const activeAt = new Date().toISOString();
      const { error } = await supabase
        .from("profiles")
        .update({ last_active_at: activeAt })
        .eq("id", userId);
      if (error) {
        console.error("ERRO AO ATUALIZAR ATIVIDADE DO USUÁRIO:", error);
      }
    } catch (error) {
      console.error("ERRO AO ATUALIZAR ATIVIDADE DO USUÁRIO:", error);
    }
  }

  // Atualiza a atividade ao abrir o app e enquanto o usuário estiver usando-o.
  useEffect(() => {
    if (!currentUserId) return;

    const updateActivityIfVisible = () => {
      if (document.visibilityState === "visible") {
        void markCurrentUserActive(currentUserId);
      }
    };

    updateActivityIfVisible();
    const intervalId = window.setInterval(updateActivityIfVisible, 5 * 60 * 1000);
    document.addEventListener("visibilitychange", updateActivityIfVisible);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", updateActivityIfVisible);
    };
  }, [currentUserId]);

  useEffect(() => {
    const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const isRecoveryUrl = hashParams.get("type") === "recovery";

    async function checkSession() {
      if (isRecoveryUrl) {
        setScreen("resetPassword");
        setResetPasswordForm({
          newPassword: "",
          confirmPassword: "",
        });
        setMessage("");
        setCheckingSession(false);
        return;
      }

      const { data } = await supabase.auth.getSession();

      if (data.session) {
        setCurrentUserId(data.session.user.id);
        setProfileEditMode(false);
        setAgeVerified(true);
        await checkAdminStatus();
        await loadProfile(data.session.user.id);
      } else {
        setScreen("landing");
      }

      setCheckingSession(false);
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === "PASSWORD_RECOVERY") {
          setScreen("resetPassword");
          setResetPasswordForm({
            newPassword: "",
            confirmPassword: "",
          });
          setMessage("");
          return;
        }

        if (session && !isRecoveryUrl) {
          setCurrentUserId(session.user.id);
          setProfileEditMode(false);
          await checkAdminStatus();
          await loadProfile(session.user.id);
        }
      }
    );

    checkSession();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const splashTimer = window.setTimeout(() => {
      setSplashFading(true);

      window.setTimeout(() => {
        setShowSplash(false);
      }, 450);
    }, 3000);

    return () => window.clearTimeout(splashTimer);
  }, []);

  if (checkingSession || showSplash) {
    return (
      <main
      className="moon-app"
      style={{
        position: "relative",
        overflow: "hidden",
        background: "#050505",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(circle at 50% 15%, rgba(214,191,150,0.22) 0%, rgba(201,181,138,0.11) 20%, rgba(201,181,138,0.035) 42%, rgba(0,0,0,0) 68%), radial-gradient(circle at 12% 70%, rgba(201,181,138,0.075) 0%, rgba(0,0,0,0) 42%), radial-gradient(circle at 88% 72%, rgba(201,181,138,0.065) 0%, rgba(0,0,0,0) 44%), radial-gradient(ellipse at center, rgba(0,0,0,0) 48%, rgba(0,0,0,0.34) 100%)",
        }}
      />


        <section
          aria-label="MOON"
          style={{
            width: "100%",
            height: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            zIndex: 1,
            background: "#050505",
            opacity: splashFading ? 0 : 1,
            transition: "opacity 450ms ease",
          }}
        >
          <style>{`
            @keyframes moonSplashLogo {
              0% {
                opacity: 0;
                transform: scale(0.72);
                letter-spacing: 24px;
              }
              18% {
                opacity: 1;
                transform: scale(0.86);
                letter-spacing: 15px;
              }
              55% {
                opacity: 1;
                transform: scale(1);
                letter-spacing: 10px;
              }
              78% {
                opacity: 1;
                transform: scale(1);
                letter-spacing: 10px;
              }
              100% {
                opacity: 0;
                transform: scale(1.32);
                letter-spacing: 8px;
              }
            }

            @keyframes moonSplashGlow {
              0% {
                opacity: 0;
                transform: scale(0.65);
              }
              35% {
                opacity: 0.35;
                transform: scale(0.9);
              }
              70% {
                opacity: 0.7;
                transform: scale(1);
              }
              100% {
                opacity: 0;
                transform: scale(1.45);
              }
            }

            @keyframes moonSplashTagline {
              0%, 48% {
                opacity: 0;
                transform: translateY(8px);
              }
              60% {
                opacity: 1;
                transform: translateY(0);
              }
              88% {
                opacity: 1;
                transform: translateY(0);
              }
              100% {
                opacity: 0;
                transform: translateY(-4px);
              }
            }

            .moon-splash-logo {
              animation: moonSplashLogo 2.8s cubic-bezier(.22,.61,.36,1) forwards;
              will-change: transform, opacity, letter-spacing;
            }

            .moon-splash-glow {
              animation: moonSplashGlow 2.8s ease-out forwards;
              will-change: transform, opacity;
            }

            .moon-splash-tagline {
              animation: moonSplashTagline 2.8s ease-out forwards;
              will-change: transform, opacity;
            }
          `}</style>

          <div
            style={{
              position: "absolute",
              width: "min(82vw, 470px)",
              height: "min(82vw, 470px)",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(214,191,150,0.18) 0%, rgba(214,191,150,0.07) 30%, rgba(0,0,0,0) 68%)",
              filter: "blur(12px)",
            }}
            className="moon-splash-glow"
          />

          <div
            style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
            }}
          >
            <div
              className="moon-splash-logo moon-logo"
              style={{
                margin: 0,
                color: "#f3ead9",
                textShadow:
                  "0 0 18px rgba(214,191,150,0.18), 0 0 42px rgba(214,191,150,0.08)",
                whiteSpace: "nowrap",
              }}
            >
              MOON
            </div>

            <div
              className="moon-splash-tagline"
              style={{
                marginTop: "18px",
                color: "#d6bf96",
                fontSize: "11px",
                letterSpacing: "5px",
                fontWeight: 400,
                whiteSpace: "nowrap",
              }}
            >
              FIND YOUR NIGHT.
            </div>
          </div>
        </section>

      </main>
    );
  }

  {showIosInstallGuide && (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="moon-ios-install-title"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(0,0,0,0.82)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
      onClick={() => setShowIosInstallGuide(false)}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "390px",
          maxHeight: "calc(100vh - 40px)",
          overflowY: "auto",
          border: "1px solid #292929",
          background: "#0b0b0b",
          padding: "28px 22px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            textAlign: "center",
            color: "#c9b58a",
            fontSize: "9px",
            letterSpacing: "2px",
            marginBottom: "10px",
          }}
        >
          MOON
        </div>

        <h2
          id="moon-ios-install-title"
          style={{
            margin: "0 0 10px",
            textAlign: "center",
            color: "#f4ead7",
            fontSize: "19px",
            fontWeight: 400,
            letterSpacing: "0.6px",
          }}
        >
          ADICIONE A MOON AO CELULAR
        </h2>

        <p
          style={{
            margin: "0 0 24px",
            textAlign: "center",
            color: "#f4ead7",
            fontSize: "10px",
            lineHeight: "1.6",
          }}
        >
          No iPhone, a instalação é feita pelo menu Compartilhar do Safari.
        </p>

        <div
          style={{
            borderTop: "1px solid #242424",
            borderBottom: "1px solid #242424",
            padding: "18px 0",
          }}
        >
          {[
            ["01", "Abra a MOON no Safari."],
            ["02", "Toque no botão Compartilhar do navegador."],
            ["03", "Role o menu e toque em “Adicionar à Tela de Início”."],
            ["04", "Confirme tocando em “Adicionar”."],
          ].map(([number, text]) => (
            <div
              key={number}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
                marginBottom: number === "04" ? 0 : "16px",
              }}
            >
              <div
                style={{
                  width: "25px",
                  height: "25px",
                  border: "1px solid #c9b58a",
                  color: "#c9b58a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "8px",
                  letterSpacing: "0.5px",
                  flexShrink: 0,
                }}
              >
                {number}
              </div>

              <div
                style={{
                  color: "#f4ead7",
                  fontSize: "10px",
                  lineHeight: "1.55",
                  paddingTop: "3px",
                }}
              >
                {text}
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowIosInstallGuide(false)}
          style={{
            width: "100%",
            height: "44px",
            marginTop: "20px",
            border: "1px solid #c9b58a",
            background: "#15130f",
            color: "#c9b58a",
            fontSize: "9px",
            letterSpacing: "1.6px",
            cursor: "pointer",
          }}
        >
          ENTENDI
        </button>
      </div>
    </div>
  )}
  return (
    <>
      <style>{`
        .moon-app button { border-radius: 14px !important; }
        .moon-app .home-buttons button,
        .moon-app .form-screen form > button[type="submit"] { border-radius: 999px !important; }
        .moon-app button:focus-visible { outline: 1px solid #c9b58a; outline-offset: 3px; }
        @keyframes moonAppEnter {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
      <main
        className="moon-app"
        style={{
          animation: "moonAppEnter 500ms ease-out both",
          position: "relative",
          overflow: "hidden",
          background: "#050505",
        }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(circle at 50% 15%, rgba(214,191,150,0.22) 0%, rgba(201,181,138,0.11) 20%, rgba(201,181,138,0.035) 42%, rgba(0,0,0,0) 68%), radial-gradient(circle at 12% 70%, rgba(201,181,138,0.075) 0%, rgba(0,0,0,0) 42%), radial-gradient(circle at 88% 72%, rgba(201,181,138,0.065) 0%, rgba(0,0,0,0) 44%), radial-gradient(ellipse at center, rgba(0,0,0,0) 48%, rgba(0,0,0,0.34) 100%)",
        }}
      />

      {captureShieldActive && (
        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 2147483647,
            background: "#050505",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#f4ead7",
            fontSize: "11px",
            letterSpacing: "2px",
            textTransform: "uppercase",
            pointerEvents: "all",
          }}
        >
          MOON • CONTEÚDO PROTEGIDO
        </div>
      )}

      {ratingPromptOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="moon-rating-title"
          style={{
            position: "fixed", inset: 0, zIndex: 10000,
            display: "flex", alignItems: "center", justifyContent: "center",
            padding: "20px", background: "rgba(0,0,0,.62)", backdropFilter: "blur(8px)",
          }}
        >
          <div style={{
            width: "min(390px, 100%)", padding: "25px 22px 20px", position: "relative",
            background: "linear-gradient(145deg, #171717, #090909)",
            border: "1px solid rgba(201,181,138,.38)", borderRadius: "22px",
            boxShadow: "0 24px 80px rgba(0,0,0,.55)", color: "#f4ead7", textAlign: "center",
          }}>
            <button type="button" aria-label="Fechar avaliação" onClick={dismissRatingPrompt} style={{
              position: "absolute", top: "12px", right: "12px", border: 0, background: "transparent",
              color: "#918b80", fontSize: "22px", cursor: "pointer", lineHeight: 1,
            }}>×</button>
            <div style={{ fontSize: "28px", marginBottom: "10px" }}>☾</div>
            <h2 id="moon-rating-title" style={{ margin: "0 12px 8px", fontSize: "19px", letterSpacing: ".2px", fontWeight: 600 }}>
              Como está sendo sua experiência?
            </h2>
            <p style={{ margin: "0 0 22px", color: "#f4ead7", fontSize: "13px", lineHeight: 1.6 }}>
              Sua opinião ajuda a MOON a evoluir.
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginBottom: "10px" }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} type="button" aria-label={`${star} ${star === 1 ? "estrela" : "estrelas"}`} aria-pressed={ratingStars === star}
                  onClick={() => setRatingStars(star)} style={{
                    padding: "2px", border: 0, background: "transparent", cursor: "pointer",
                    color: star <= ratingStars ? "#f5bd52" : "#5f5d59", fontSize: "35px", lineHeight: 1,
                    transform: star === ratingStars ? "scale(1.12)" : "scale(1)", transition: "transform .15s ease, color .15s ease",
                  }}>★</button>
              ))}
            </div>
            <div style={{ minHeight: "18px", marginBottom: ratingStars > 0 && ratingStars <= 3 ? "10px" : "18px", color: "#f4ead7", fontSize: "11px" }}>
              {ratingStars ? `${ratingStars} ${ratingStars === 1 ? "estrela selecionada" : "estrelas selecionadas"}` : "Toque para selecionar sua nota"}
            </div>
            {ratingStars > 0 && ratingStars <= 3 && (
              <div style={{ marginBottom: "16px", textAlign: "left" }}>
                <label htmlFor="moon-rating-feedback" style={{ display: "block", marginBottom: "8px", color: "#d6cbb6", fontSize: "12px", fontWeight: 600 }}>
                  Conte-nos o que poderíamos melhorar
                </label>
                <textarea id="moon-rating-feedback" value={ratingFeedback} onChange={(event) => setRatingFeedback(event.target.value.slice(0, 1000))}
                  placeholder="Sua sugestão (opcional)" rows={3} maxLength={1000}
                  style={{ boxSizing: "border-box", width: "100%", resize: "vertical", borderRadius: "10px", border: "1px solid rgba(201,181,138,.28)", background: "#0d0d0d", color: "#f4ead7", padding: "11px", font: "inherit", fontSize: "12px", outlineColor: "#c9b58a" }} />
              </div>
            )}
            <button type="button" disabled={ratingStars === 0 || ratingSubmitting} onClick={submitMoonRating} style={{
              width: "100%", minHeight: "46px", border: 0, borderRadius: "12px",
              background: ratingStars === 0 || ratingSubmitting ? "#35332f" : "#c9b58a",
              color: ratingStars === 0 || ratingSubmitting ? "#77736b" : "#111", fontSize: "12px",
              fontWeight: 700, letterSpacing: "1px", cursor: ratingStars === 0 || ratingSubmitting ? "not-allowed" : "pointer",
            }}>{ratingSubmitting ? "ENVIANDO..." : "ENVIAR AVALIAÇÃO"}</button>
            <button type="button" onClick={dismissRatingPrompt} style={{
              width: "100%", minHeight: "42px", marginTop: "8px", border: "1px solid #34312b",
              borderRadius: "12px", background: "transparent", color: "#f4ead7", fontSize: "12px", cursor: "pointer",
            }}>AGORA NÃO</button>
          </div>
        </div>
      )}

      {toast && (
        <>
        <style>{`@keyframes moonToastIn { from { opacity: 0; transform: translate(-50%, -8px); } to { opacity: 1; transform: translate(-50%, 0); } }`}</style>
        <div
          role="status"
          aria-live="polite"
          style={{
            position: "fixed",
            top: "22px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 9999,
            width: "min(420px, calc(100% - 30px))",
            padding: "14px 16px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            background: "linear-gradient(135deg, rgba(22,20,16,.98), rgba(9,9,9,.97))",
            border: "1px solid rgba(201,181,138,.42)",
            borderLeft: "3px solid #c9b58a",
            borderRadius: "15px",
            boxShadow: "0 16px 44px rgba(0,0,0,.48)",
            backdropFilter: "blur(16px)",
            color: "#f4ead7",
            animation: "moonToastIn 220ms ease-out",
            overflow: "hidden",
          }}
        >
          <div style={{ minWidth: 0, flex: 1 }}>
            <div
              style={{
                color: "#f4ead7",
                fontSize: "12px",
                letterSpacing: "1.2px",
                lineHeight: 1.4,
              }}
            >
              {toast.title}
            </div>
            {toast.body && (
              <div
                style={{
                  marginTop: "3px",
                  color: "#f4ead7",
                  fontSize: "11px",
                  lineHeight: 1.5,
                }}
              >
                {toast.body}
              </div>
            )}
          </div>
        </div>
        </>
      )}

      {/* CONFIRMAÇÃO 18+ */}

      {screen === "landing" && (
        <section
          className="home-screen"
          style={{ minHeight: "100vh", overflowY: "auto", boxSizing: "border-box", paddingBottom: "80px" }}
        >
          <div style={{ width: "min(920px, calc(100% - 32px))", margin: "0 auto", paddingTop: "42px", textAlign: "center" }}>
            <div className="moon-logo">MOON</div>
            <p className="moon-tagline">FIND YOUR NIGHT.</p>
            <h1 style={{ color: "#f4ead7", fontSize: "clamp(22px, 4vw, 34px)", fontWeight: 400, letterSpacing: "2px", lineHeight: 1.35, margin: "30px auto 12px" }}>UMA CONVERSA. UM OLHAR. UMA NOVA HISTÓRIA.</h1>
            <p style={{ color: "#f4ead7", fontSize: "12px", lineHeight: 1.8, maxWidth: "520px", margin: "0 auto 24px" }}>Conexões reais começam com uma simples conversa.</p>
            <button type="button" onClick={() => { setMessage(""); setScreen("ageGate"); }} style={{ minWidth: "190px", padding: "15px 28px", border: "1px solid #c9b58a", background: "#c9b58a", color: "#090909", fontSize: "10px", fontWeight: 600, letterSpacing: "2px", cursor: "pointer" }}>CONTINUAR</button>
          </div>

          <div style={{ width: "min(920px, calc(100% - 32px))", margin: "65px auto 0", textAlign: "left" }}>
            <section style={{ padding: "42px 0 20px", borderTop: "1px solid rgba(201,181,138,0.16)" }}>
              <div style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto" }}>
                <div style={{ color: "#c9b58a", fontSize: "9px", letterSpacing: "3.5px", marginBottom: "15px" }}>SOBRE A MOON</div>
                <h2 style={{ color: "#f4ead7", fontSize: "clamp(24px, 4vw, 34px)", fontWeight: 400, letterSpacing: "1.5px", lineHeight: 1.25, margin: "0 0 18px" }}>Uma nova forma de se conectar.</h2>
                <p style={{ color: "#f4ead7", fontSize: "13px", lineHeight: 1.9, margin: 0 }}>A MOON é uma plataforma de relacionamento e conexões criada para aproximar pessoas. Um espaço para conhecer novos perfis, descobrir interesses em comum, iniciar conversas e explorar novas possibilidades.</p>
                <p style={{ color: "#f4ead7", fontSize: "13px", lineHeight: 1.9, margin: "14px 0 0" }}>A plataforma nasceu em Florianópolis e foi pensada para pessoas gays, bissexuais, trans e queer que desejam conhecer novas pessoas com mais liberdade, controle e segurança.</p>
              </div>
            </section>

            <section style={{ padding: "55px 0 20px" }}>
              <div style={{ textAlign: "center", marginBottom: "28px" }}>
                <div style={{ color: "#c9b58a", fontSize: "9px", letterSpacing: "3.5px", marginBottom: "12px" }}>COMO FUNCIONA</div>
                <h2 style={{ color: "#f4ead7", fontSize: "25px", fontWeight: 400, letterSpacing: "1.5px", margin: 0 }}>Conheça. Conecte. Converse.</h2>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "12px" }}>
                {[
                  ["01", "CRIE SEU PERFIL", "Adicione suas fotos, informações e conte um pouco sobre você."],
                  ["02", "DESCUBRA PESSOAS", "Explore perfis, use filtros e descubra pessoas próximas."],
                  ["03", "CONECTE-SE", "Curta perfis, encontre interesses em comum e crie novas conexões."],
                  ["04", "CONVERSE", "Comece uma conversa e continue a conexão em tempo real."],
                ].map(([number, title, text]) => (
                  <article key={number} style={{ minHeight: "170px", boxSizing: "border-box", padding: "24px", border: "1px solid rgba(201,181,138,0.16)", background: "rgba(255,255,255,0.018)" }}>
                    <div style={{ color: "#c9b58a", fontSize: "9px", letterSpacing: "2px", marginBottom: "20px" }}>{number}</div>
                    <h3 style={{ color: "#f4ead7", fontSize: "11px", fontWeight: 500, letterSpacing: "1.5px", margin: "0 0 12px" }}>{title}</h3>
                    <p style={{ color: "#f4ead7", fontSize: "11px", lineHeight: 1.75, margin: 0 }}>{text}</p>
                  </article>
                ))}
              </div>
            </section>

            <section style={{ padding: "55px 0 20px" }}>
              <div style={{ textAlign: "center", marginBottom: "28px" }}>
                <div style={{ color: "#c9b58a", fontSize: "9px", letterSpacing: "3.5px", marginBottom: "12px" }}>RECURSOS</div>
                <h2 style={{ color: "#f4ead7", fontSize: "25px", fontWeight: 400, letterSpacing: "1.5px", margin: 0 }}>Feito para você explorar.</h2>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "10px" }}>
                {[
                  "Filtros ilimitados", "Status ativo em tempo real", "Confirmação de leitura", "Indicador de digitação", "Mapa de usuários até 50 km", "Ocultar perfil", "Curtidas e conexões", "Conversas em tempo real", "Verificação de vivacidade", "Bloquear e denunciar",
                ].map((item) => (
                  <div key={item} style={{ padding: "16px 18px", border: "1px solid rgba(201,181,138,0.12)", color: "#f4ead7", fontSize: "10px", lineHeight: 1.5 }}>
                    <span style={{ color: "#c9b58a", marginRight: "9px" }}>+</span>{item}
                  </div>
                ))}
              </div>
            </section>

            <section style={{ padding: "55px 0 20px" }}>
              <div style={{ border: "1px solid rgba(201,181,138,0.16)", background: "rgba(201,181,138,0.025)", padding: "34px clamp(22px, 5vw, 48px)" }}>
                <div style={{ color: "#c9b58a", fontSize: "9px", letterSpacing: "3.5px", marginBottom: "14px" }}>SEGURANÇA</div>
                <h2 style={{ color: "#f4ead7", fontSize: "25px", fontWeight: 400, letterSpacing: "1.2px", margin: "0 0 16px" }}>Sua segurança vem primeiro.</h2>
                <p style={{ color: "#f4ead7", fontSize: "12px", lineHeight: 1.8, margin: "0 0 14px" }}>A MOON oferece recursos para que você tenha mais controle sobre sua experiência, incluindo ocultar perfis, bloquear usuários e denunciar comportamentos inadequados.</p>
                <p style={{ color: "#f4ead7", fontSize: "12px", lineHeight: 1.8, margin: 0 }}>A plataforma é destinada exclusivamente a maiores de 18 anos e conta com verificação de vivacidade para ajudar a confirmar a presença de uma pessoa real por trás do perfil.</p>
              </div>
            </section>

            <section style={{ padding: "55px 0 20px" }}>
              <div style={{ textAlign: "center", marginBottom: "28px" }}>
                <div style={{ color: "#c9b58a", fontSize: "9px", letterSpacing: "3.5px", marginBottom: "12px" }}>FAQ</div>
                <h2 style={{ color: "#f4ead7", fontSize: "25px", fontWeight: 400, letterSpacing: "1.5px", margin: 0 }}>Perguntas frequentes.</h2>
              </div>
              <div style={{ display: "grid", gap: "8px" }}>
                {[
                  ["A MOON É GRATUITA?", "A MOON possui recursos gratuitos para criar perfil, descobrir pessoas, curtir perfis e conversar. Alguns recursos adicionais podem ser disponibilizados como recursos pagos."],
                  ["A MOON É 18+?", "Sim. A MOON é destinada exclusivamente a pessoas maiores de 18 anos."],
                  ["PRECISO DAR MATCH PARA CONVERSAR?", "Não. Na MOON, você pode iniciar uma conversa sem precisar esperar um Match."],
                  ["COMO FUNCIONA A VERIFICAÇÃO?", "A verificação de vivacidade utiliza a câmera para ajudar a confirmar que existe uma pessoa real por trás do perfil."],
                  ["POSSO OCULTAR OU BLOQUEAR UM PERFIL?", "Sim. A MOON oferece recursos para ocultar perfis, bloquear usuários e realizar denúncias."],
                  ["A MOON É DE FLORIANÓPOLIS?", "A MOON nasceu em Florianópolis, mas a plataforma foi criada para conectar pessoas independentemente da cidade."],
                ].map(([question, answer]) => (
                  <div key={question} style={{ padding: "20px", border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.012)" }}>
                    <div style={{ color: "#f4ead7", fontSize: "10px", fontWeight: 500, letterSpacing: "1.2px", marginBottom: "9px" }}>{question}</div>
                    <p style={{ color: "#f4ead7", fontSize: "11px", lineHeight: 1.75, margin: 0 }}>{answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <section style={{ padding: "55px 0 20px" }}>
              <div style={{ textAlign: "center", padding: "42px 24px", border: "1px solid rgba(201,181,138,0.22)", background: "radial-gradient(circle at center, rgba(201,181,138,0.08), rgba(0,0,0,0) 65%)" }}>
                <div style={{ color: "#c9b58a", fontSize: "9px", letterSpacing: "4px", marginBottom: "14px" }}>LANÇAMENTO</div>
                <div style={{ color: "#f4ead7", fontSize: "clamp(28px, 6vw, 44px)", fontWeight: 400, letterSpacing: "5px" }}>10.10.2026</div>
                <p style={{ color: "#f4ead7", fontSize: "11px", letterSpacing: "1.5px", margin: "16px 0 0" }}>A MOON ESTÁ CHEGANDO.</p>
              </div>
            </section>

            <section style={{ padding: "55px 0 20px" }}>
              <div style={{ textAlign: "center", marginBottom: "25px" }}>
                <div style={{ color: "#c9b58a", fontSize: "9px", letterSpacing: "3.5px", marginBottom: "12px" }}>INFORMAÇÕES</div>
                <h2 style={{ color: "#f4ead7", fontSize: "22px", fontWeight: 400, letterSpacing: "1px", margin: 0 }}>Transparência e controle.</h2>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "10px" }}>
                {[["TERMOS DE USO", "terms"], ["POLÍTICA DE PRIVACIDADE", "privacy"], ["POLÍTICA DE COOKIES", "cookies"]].map(([label, page]) => (
                  <button key={page} type="button" onClick={() => { setLegalPage(page); setMessage(""); }} style={{ minHeight: "58px", padding: "0 18px", border: "1px solid rgba(201,181,138,0.16)", background: "rgba(255,255,255,0.012)", color: "#f4ead7", cursor: "pointer", fontSize: "9px", letterSpacing: "1.3px" }}>
                    {label}
                  </button>
                ))}
              </div>
            </section>

            <div style={{ padding: "45px 0 10px", textAlign: "center", color: "#55514b", fontSize: "9px", lineHeight: 1.8, letterSpacing: "0.8px" }}>
              MOON · FIND YOUR NIGHT.<br />
              Plataforma 18+ de relacionamento e conexões.
            </div>
          </div>
        </section>
      )}

      {/* CONFIRMAÇÃO DE IDADE */}

      {screen === "ageGate" && (
        <section className="home-screen" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", boxSizing: "border-box", padding: "40px 20px" }}>
          <div className="moon-logo">MOON</div>
          <p className="moon-tagline">FIND YOUR NIGHT.</p>
          <div style={{ maxWidth: "430px", width: "100%", margin: "35px auto 0", textAlign: "center" }}>
            <p style={{ color: "#f4ead7", fontSize: "18px", letterSpacing: "2px", marginBottom: "12px" }}>VOCÊ TEM 18 ANOS OU MAIS?</p>
            <p style={{ color: "#f4ead7", fontSize: "12px", lineHeight: "1.7", marginBottom: "22px" }}>A MOON é destinada exclusivamente a maiores de 18 anos. Confirme sua idade para continuar.</p>
            <div className="home-buttons">
              <button type="button" onClick={() => { setAgeVerified(true); setScreen("home"); setMessage(""); }}>SIM, TENHO 18+</button>
              <button type="button" onClick={() => setMessage("Você precisa ter 18 anos ou mais para entrar na MOON.")}>NÃO TENHO 18</button>
            </div>
            {message && <p className="form-subtitle" style={{ marginTop: "16px" }}>{message}</p>}
            <button type="button" onClick={() => { setMessage(""); setScreen("landing"); }} style={{ marginTop: "24px", padding: "8px 12px", border: "0", background: "transparent", color: "#777", fontSize: "9px", letterSpacing: "1px", cursor: "pointer" }}>VOLTAR</button>
          </div>
        </section>
      )}

      {/* TELA INICIAL */}

      {matchTarget && (
        <>
          <style>{`
            @keyframes moonMatchBackdrop {
              from { opacity: 0; }
              to { opacity: 1; }
            }
            @keyframes moonMatchCard {
              0% { opacity: 0; transform: translateY(24px) scale(0.96); }
              100% { opacity: 1; transform: translateY(0) scale(1); }
            }
            @keyframes moonMatchPhotoLeft {
              0% { opacity: 0; transform: translateX(-24px) rotate(-6deg); }
              100% { opacity: 1; transform: translateX(0) rotate(-6deg); }
            }
            @keyframes moonMatchPhotoRight {
              0% { opacity: 0; transform: translateX(24px) rotate(6deg); }
              100% { opacity: 1; transform: translateX(0) rotate(6deg); }
            }
            @media (max-width: 600px) {
              .moon-match-overlay { padding: 20px; }
              .moon-match-card { width: min(100%, 360px) !important; padding: 30px 20px !important; }
              .moon-match-photos { height: 230px !important; }
              .moon-match-photo { width: 150px !important; height: 205px !important; }
            }
          `}</style>

          <div
            className="moon-match-overlay"
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 9999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "30px",
              background: "rgba(0, 0, 0, 0.88)",
              backdropFilter: "blur(12px)",
              animation: "moonMatchBackdrop 0.35s ease-out",
            }}
          >
            <div
              className="moon-match-card"
              style={{
                width: "min(100%, 430px)",
                padding: "38px 30px 30px",
                border: "1px solid #2a2a2a",
                background: "#090909",
                textAlign: "center",
                boxSizing: "border-box",
                animation: "moonMatchCard 0.45s cubic-bezier(.2,.8,.2,1)",
              }}
            >
              <div
                style={{
                  color: "#c9b58a",
                  fontSize: "9px",
                  letterSpacing: "3px",
                  marginBottom: "14px",
                }}
              >
                MOON
              </div>

              <h2
                style={{
                  margin: 0,
                  color: "#f4ead7",
                  fontSize: "25px",
                  fontWeight: 400,
                  letterSpacing: "1px",
                }}
              >
                VOCÊS SE CONECTARAM
              </h2>

              <p
                style={{
                  margin: "10px 0 26px",
                  color: "#f4ead7",
                  fontSize: "11px",
                  lineHeight: 1.6,
                }}
              >
                Agora vocês podem começar uma conversa.
              </p>

              <div
                className="moon-match-photos"
                style={{
                  position: "relative",
                  height: "270px",
                  margin: "0 auto 30px",
                  maxWidth: "340px",
                }}
              >
                <div
                  className="moon-match-photo"
                  style={{
                    position: "absolute",
                    left: "14px",
                    top: "24px",
                    width: "175px",
                    height: "235px",
                    overflow: "hidden",
                    border: "2px solid #171717",
                    background: "#111",
                    transform: "rotate(-6deg)",
                    animation: "moonMatchPhotoLeft 0.55s 0.12s both cubic-bezier(.2,.8,.2,1)",
                    zIndex: 1,
                  }}
                >
                  {matchTarget.ownPhoto ? (
                    <img
                      src={matchTarget.ownPhoto}
                      alt="Sua foto"
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    />
                  ) : (
                    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "#f4ead7", fontSize: "9px", letterSpacing: "1px" }}>
                      SUA FOTO
                    </div>
                  )}
                </div>

                <div
                  className="moon-match-photo"
                  style={{
                    position: "absolute",
                    right: "14px",
                    top: "10px",
                    width: "175px",
                    height: "235px",
                    overflow: "hidden",
                    border: "2px solid #c9b58a",
                    background: "#111",
                    transform: "rotate(6deg)",
                    animation: "moonMatchPhotoRight 0.55s 0.18s both cubic-bezier(.2,.8,.2,1)",
                    zIndex: 2,
                  }}
                >
                  {matchTarget.targetPhoto ? (
                    <img
                      src={matchTarget.targetPhoto}
                      alt={matchTarget.profile?.name || "Perfil"}
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    />
                  ) : (
                    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "#f4ead7", fontSize: "9px", letterSpacing: "1px" }}>
                      FOTO
                    </div>
                  )}
                </div>
              </div>

              <div
                style={{
                  color: "#f4ead7",
                  fontSize: "13px",
                  fontWeight: 500,
                  letterSpacing: "0.5px",
                  marginBottom: "22px",
                }}
              >
                {matchTarget.profile?.name || "Nova conexão"}
              </div>

              <div style={{ display: "grid", gap: "10px" }}>
                <button
                  type="button"
                  onClick={async () => {
                    const profile = matchTarget.profile;
                    setMatchTarget(null);
                    if (profile?.id) {
                      await handleChat(profile, "inside");
                    }
                  }}
                  style={{
                    width: "100%",
                    height: "46px",
                    border: "1px solid #c9b58a",
                    background: "#c9b58a",
                    color: "#090909",
                    fontSize: "10px",
                    fontWeight: 600,
                    letterSpacing: "1.2px",
                    cursor: "pointer",
                  }}
                >
                  ENVIAR MENSAGEM
                </button>

                <button
                  type="button"
                  onClick={() => setMatchTarget(null)}
                  style={{
                    width: "100%",
                    height: "44px",
                    border: "1px solid #333",
                    background: "transparent",
                    color: "#c9b58a",
                    fontSize: "10px",
                    fontWeight: 500,
                    letterSpacing: "1.2px",
                    cursor: "pointer",
                  }}
                >
                  AGORA NÃO
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {screen === "home" && (
        <section className="home-screen" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", boxSizing: "border-box", padding: "40px 20px" }}>
          <div className="moon-logo">MOON</div>
          <p className="moon-tagline">FIND YOUR NIGHT.</p>
          <div style={{ width: "min(100%, 390px)", margin: "42px auto 0", textAlign: "center" }}>
            <p style={{ color: "#f4ead7", fontSize: "12px", lineHeight: 1.7, marginBottom: "24px" }}>Entre na sua conta ou crie seu perfil para começar a se conectar.</p>
            <div className="home-buttons">
              <button type="button" onClick={() => { setMessage(""); setScreen("login"); }}>ENTRAR</button>
              <button type="button" onClick={() => { setMessage(""); setSignupAccountType("personal"); setScreen("register"); }}>CRIAR CONTA</button>
            </div>
            <div style={{ margin: "18px auto 0", textAlign: "center" }}>
              <button type="button" onClick={() => setInstallGuidePlatform("choose")} style={{ padding: "10px 14px", border: "1px solid rgba(201,181,138,.35)", borderRadius: "12px", background: "rgba(201,181,138,.06)", color: "#c9b58a", fontSize: "9px", letterSpacing: "1.2px", cursor: "pointer" }}>＋ ADICIONAR MOON À TELA INICIAL</button>
            </div>
            <button type="button" onClick={() => { setMessage(""); setScreen("landing"); }} style={{ marginTop: "28px", padding: "8px 12px", border: "0", background: "transparent", color: "#777", fontSize: "9px", letterSpacing: "1px", cursor: "pointer" }}>VOLTAR À APRESENTAÇÃO</button>
          </div>
        </section>
      )}

      {/* ETAPA OBRIGATÓRIA DE LOCALIZAÇÃO ANTES DO CADASTRO */}

      {screen === "registerLocation" && (
        <section
          className="form-screen"
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            boxSizing: "border-box",
            padding: "28px 22px",
            textAlign: "center",
          }}
        >
          <div className="moon-logo">MOON</div>

          <div
            aria-hidden="true"
            style={{
              width: "112px",
              height: "112px",
              margin: "26px auto",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(201,181,138,0.5)",
              background: "radial-gradient(circle, rgba(201,181,138,0.16), rgba(201,181,138,0.025) 72%)",
              color: "#c9b58a",
              fontSize: "48px",
            }}
          >
            ⌖
          </div>

          <h1 style={{ maxWidth: "440px", marginBottom: "12px" }}>
            Encontre pessoas perto de você
          </h1>

          <p className="form-subtitle" style={{ maxWidth: "390px", lineHeight: 1.8 }}>
            Antes de criar sua conta, precisamos da sua localização para ajudar o MOON a encontrar e ordenar perfis próximos de você.
          </p>

          <button
            type="button"
            onClick={handleSignupLocation}
            disabled={locationLoading}
            style={{
              width: "100%",
              maxWidth: "390px",
              minHeight: "52px",
              marginTop: "22px",
              border: "1px solid #c9b58a",
              borderRadius: "10px",
              background: "#c9b58a",
              color: "#080808",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "1.5px",
              cursor: locationLoading ? "wait" : "pointer",
              opacity: locationLoading ? 0.7 : 1,
            }}
          >
            {locationLoading ? "OBTENDO LOCALIZAÇÃO..." : "PERMITIR LOCALIZAÇÃO"}
          </button>

          <p style={{ maxWidth: "360px", color: "#f4ead7", fontSize: "10px", lineHeight: 1.7, marginTop: "16px" }}>
            A permissão será solicitada pelo navegador. É necessário permitir e obter a localização para continuar o cadastro.
          </p>

          {/Instagram/i.test(navigator.userAgent) && (
            <p style={{ maxWidth: "360px", color: "#c9b58a", fontSize: "10px", lineHeight: 1.7, margin: "12px auto 0" }}>
              Está acessando pelo Instagram? Se a localização falhar, abra o menu ⋮ e escolha “Abrir no navegador” para continuar pelo Chrome.
            </p>
          )}

          {message && (
            <p role="alert" className="form-subtitle" style={{ maxWidth: "390px", color: "#d9a7a7", lineHeight: 1.7 }}>
              {message}
            </p>
          )}

          <button
            type="button"
            onClick={() => { setMessage(""); setScreen("home"); }}
            style={{
              marginTop: "20px",
              border: "none",
              background: "transparent",
              color: "#f4ead7",
              fontSize: "10px",
              letterSpacing: "1px",
              cursor: "pointer",
            }}
          >
            VOLTAR
          </button>
        </section>
      )}

      {screen === "accountType" && (
        <section className="form-screen">
          <button className="back-button" onClick={() => { setMessage(""); setScreen("home"); }}>VOLTAR</button>
          <div className="moon-logo">MOON</div>
          <h1>Como você quer usar a MOON?</h1>
          <p className="form-subtitle">Escolha sua modalidade para continuar.</p>
          <button type="button" onClick={() => { setSignupAccountType("personal"); setMessage(""); setScreen("registerLocation"); }} style={{ width: "100%", textAlign: "left", marginTop: "16px", padding: "20px", border: "1px solid #292929", borderRadius: "14px", background: "#0b0b0b", color: "#f4ead7", cursor: "pointer" }}>
            <strong style={{ display: "block", fontSize: "13px", letterSpacing: "1px" }}>QUERO CONHECER PESSOAS</strong>
            <span style={{ display: "block", marginTop: "8px", color: "#f4ead7", fontSize: "11px", lineHeight: 1.6 }}>Crie seu perfil pessoal e aproveite as conexões da MOON.</span>
          </button>
          <button type="button" onClick={() => { setSignupAccountType("organizer"); setMessage(""); setScreen("registerLocation"); }} style={{ width: "100%", textAlign: "left", marginTop: "12px", padding: "20px", border: "1px solid rgba(201,181,138,.5)", borderRadius: "14px", background: "linear-gradient(145deg, rgba(201,181,138,.10), #0b0b0b)", color: "#f4ead7", cursor: "pointer" }}>
            <strong style={{ display: "block", color: "#c9b58a", fontSize: "13px", letterSpacing: "1px" }}>SOU ORGANIZADOR DE EVENTOS</strong>
            <span style={{ display: "block", marginTop: "8px", color: "#f4ead7", fontSize: "11px", lineHeight: 1.6 }}>Para promoters, produtores, baladas, casas noturnas e estabelecimentos.</span>
            <span style={{ display: "block", marginTop: "12px", color: "#c9b58a", fontSize: "11px", fontWeight: 700 }}>R$ 19,90/mês · eventos ilimitados</span>
          </button>
        </section>
      )}

      {/* CADASTRO */}

      {screen === "register" && (
        <section className="form-screen" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", boxSizing: "border-box", padding: "32px 22px" }}>
          <button className="back-button" type="button" onClick={() => { setScreen("home"); setMessage(""); }}>VOLTAR</button>
          <div className="moon-logo">MOON</div>
          <h1>Criar conta</h1>
          <p className="form-subtitle">Entre na MOON. O resto você completa no seu perfil.</p>
          <form onSubmit={handleSubmit} style={{ width: "100%", maxWidth: "430px", margin: "0 auto", display: "grid", gap: "13px" }}>
            <input
              type="text"
              name="name"
              placeholder="Nome de usuário"
              value={form.name}
              onChange={handleChange}
              maxLength={8}
              autoComplete="nickname"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              required
              style={{ borderRadius: "16px", minHeight: "52px" }}
            />
            <input
              type="email"
              name="email"
              placeholder="E-mail"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
              required
              style={{ borderRadius: "16px", minHeight: "52px" }}
            />
            <input
              type="password"
              name="password"
              placeholder="Senha"
              value={form.password}
              onChange={handleChange}
              minLength={6}
              autoComplete="new-password"
              required
              style={{ borderRadius: "16px", minHeight: "52px" }}
            />
            <label className="terms" style={{ margin: "6px 0 4px", alignItems: "center" }}>
              <input type="checkbox" name="terms" checked={form.terms} onChange={handleChange} />
              <span>Eu concordo com os Termos e a Política de Privacidade.</span>
            </label>
            <button type="submit" disabled={loading} style={{ minHeight: "52px", borderRadius: "999px" }}>
              {loading ? "CRIANDO CONTA..." : "CRIAR CONTA"}
            </button>
          </form>
          {message && <p role="alert" className="form-subtitle" style={{ color: "#d9a7a7", marginTop: "16px" }}>{message}</p>}
          <p className="form-subtitle" style={{ marginTop: "18px", fontSize: "10px" }}>A MOON é destinada a maiores de 18 anos. A data de nascimento será solicitada na configuração do perfil.</p>
        </section>
      )}

      {/* VERIFICAÇÃO DE PERFIL */}

      {screen === "verification" && (
        <section className="form-screen">
          <div className="moon-logo">
            MOON
          </div>

          <h1>
            Verifique seu perfil
          </h1>

          <p className="form-subtitle">
            Para manter a MOON mais segura, precisamos confirmar que existe uma pessoa real por trás desta conta.
          </p>

          <div
            style={{
              width: "100%",
              maxWidth: "430px",
              margin: "25px auto 0",
              padding: "25px",
              border: "1px solid #292929",
              borderRadius: "2px",
              textAlign: "center",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                color: "#c9b58a",
                fontSize: "12px",
                letterSpacing: "2px",
                fontWeight: "600",
                marginBottom: "15px",
              }}
            >
              VERIFICAÇÃO MOON
            </div>

            <p
              className="form-subtitle"
              style={{
                marginTop: "0",
                marginBottom: "0",
              }}
            >
              Na próxima etapa, sua câmera será usada para realizar uma verificação facial diretamente no navegador.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setMessage("");
              setScreen("verificationCamera");
            }}
            style={{
              marginTop: "25px",
            }}
          >
            COMEÇAR VERIFICAÇÃO
          </button>

          {message && (
            <p className="form-subtitle">
              {message}
            </p>
          )}
        </section>
      )}

      {/* ESTRUTURA DA CÂMERA DE VERIFICAÇÃO */}

      {screen === "verificationCamera" && (
        <section className="form-screen">
          <div className="moon-logo">
            MOON
          </div>

          <h1>
            Verificação
          </h1>

          <p className="form-subtitle">
            {verificationCameraLoading
              ? "Solicitando acesso à câmera..."
              : verificationLivenessPassed
                ? "Verificação concluída. Você pode continuar."
                : verificationFaceDetected
                  ? "Rosto detectado. Pisque uma vez para continuar."
                  : "Posicione seu rosto no centro da câmera."}
          </p>

          <div
            style={{
              width: "100%",
              maxWidth: "430px",
              aspectRatio: "4 / 5",
              margin: "25px auto 0",
              border: "1px solid #292929",
              borderRadius: "2px",
              overflow: "hidden",
              background: "#090909",
              position: "relative",
            }}
          >
            <video
              ref={verificationVideoRef}
              autoPlay
              playsInline
              muted
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: "scaleX(-1)",
                display: "block",
              }}
            />
          </div>

          <div
            style={{
              marginTop: "18px",
              fontSize: "12px",
              letterSpacing: "0.08em",
              fontWeight: 600,
              color: verificationFaceDetected ? "#f4ead7" : "#777777",
              textAlign: "center",
            }}
          >
            {verificationLivenessPassed
              ? "VERIFICAÇÃO CONCLUÍDA"
              : verificationFaceDetected
                ? "PIQUE UMA VEZ"
                : "AGUARDANDO ROSTO"}
          </div>

          <button
            type="button"
            disabled={!verificationLivenessPassed}
            onClick={async () => {
              const { data: { user: currentUser }, error: userError } =
                await supabase.auth.getUser();

              if (userError || !currentUser?.id) {
                setMessage("Não foi possível concluir a verificação.");
                return;
              }

              const { error: verificationError } = await supabase
                .from("profiles")
                .update({ is_verified: true })
                .eq("id", currentUser.id);

              if (verificationError) {
                console.error("ERRO AO SALVAR VERIFICAÇÃO:", verificationError);
                setMessage("Não foi possível salvar sua verificação. Tente novamente.");
                return;
              }

              setMessage("Perfil verificado com sucesso.");
              setScreen("profile");
            }}
            style={{
              marginTop: "22px",
              opacity: verificationLivenessPassed ? 1 : 0.45,
            }}
          >
            CONTINUAR
          </button>

          {message && (
            <p
              className="form-subtitle"
              style={{
                marginTop: "18px",
              }}
            >
              {message}
            </p>
          )}
        </section>
      )}

      {/* LOGIN */}

      {screen === "login" && (
        <section className="form-screen">

          <button
            className="back-button"
            type="button"
            onClick={() => {
              setScreen("home");
              setMessage("");
            }}
          >
            VOLTAR
          </button>

          <div className="moon-logo">
            MOON
          </div>

          <h1>
            Bem-vindo de volta
          </h1>

          <p className="form-subtitle">
            Entre na sua noite.
          </p>

          <form
            onSubmit={
              handleLogin
            }
          >

            <input
              type="email"
              name="email"
              placeholder="E-mail"
              value={
                loginForm.email
              }
              onChange={
                handleLoginChange
              }
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Senha"
              value={
                loginForm.password
              }
              onChange={
                handleLoginChange
              }
              required
            />

            <button
              type="submit"
              disabled={
                loading
              }
            >
              {loading
                ? "ENTRANDO..."
                : "ENTER"}
            </button>

          </form>

          <button
            type="button"
            className="back-button"
            onClick={handleForgotPassword}
            disabled={forgotPasswordLoading}
            style={{ marginTop: "14px" }}
          >
            {forgotPasswordLoading ? "ENVIANDO..." : "ESQUECI MINHA SENHA"}
          </button>

          {message && (
            <p className="form-subtitle">
              {message}
            </p>
          )}


        </section>
      )}

      {/* REDEFINIR SENHA */}

      {screen === "resetPassword" && (
        <section className="form-screen">

          <button
            className="back-button"
            onClick={() => {
              setScreen(
                "home"
              );

              setMessage("");
            }}
          >
            VOLTAR
          </button>


          <div className="moon-logo">MOON</div>

          <h1>
            Nova senha
          </h1>

          <p className="form-subtitle">
            Escolha uma nova senha para sua conta.
          </p>

          <div style={{ display: "grid", gap: "12px" }}>
            <input
              type="password"
              placeholder="Nova senha"
              value={resetPasswordForm.newPassword}
              onChange={(event) => {
                setResetPasswordForm({
                  ...resetPasswordForm,
                  newPassword: event.target.value,
                });
                setMessage("");
              }}
              autoComplete="new-password"
            />

            <input
              type="password"
              placeholder="Confirmar nova senha"
              value={resetPasswordForm.confirmPassword}
              onChange={(event) => {
                setResetPasswordForm({
                  ...resetPasswordForm,
                  confirmPassword: event.target.value,
                });
                setMessage("");
              }}
              autoComplete="new-password"
            />

            <button
              type="button"
              onClick={handleResetPassword}
              disabled={resetPasswordLoading}
            >
              {resetPasswordLoading ? "SALVANDO..." : "SALVAR NOVA SENHA"}
            </button>
          </div>

          {message && (
            <p className="form-subtitle">
              {message}
            </p>
          )}

        </section>
      )}

      {/* DOCUMENTOS LEGAIS */}

      {legalPage && (
        <section
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 5000,
            width: "100vw",
            height: "100vh",
            overflowY: "auto",
            boxSizing: "border-box",
            background: "#050505",
            display: "flex",
            justifyContent: "center",
            padding: "24px 16px 60px",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "760px",
              minHeight: "100%",
              boxSizing: "border-box",
            }}
          >

          <div style={{ display: "flex", justifyContent: "center", marginTop: "28px" }}>
            <button
              className="back-button"
              type="button"
              onClick={() => { setLegalPage(null); setMessage(""); }}
            >
              VOLTAR
            </button>
          </div>

          <div style={{ textAlign: "center", marginBottom: "34px" }}>
            <div className="moon-logo">MOON</div>
            <p className="moon-tagline">FIND YOUR NIGHT.</p>
          </div>

          <style>{`
            .legal-document { color: #f4ead7; font-size: 11px; line-height: 1.85; }
            .legal-document p { margin: 0 0 16px; }
            .legal-document h2 { color: #d6b97d; font-size: 10px; font-weight: 500; letter-spacing: 1.4px; margin: 28px 0 10px; }
            .legal-document strong { color: #d8d0c1; font-weight: 500; }
            @media (max-width: 600px) {
              .legal-document { font-size: 10px; line-height: 1.8; }
              .legal-document h2 { font-size: 9px; margin-top: 24px; }
            }
            .back-button {
              border: 1px solid #c9b58a !important;
              color: #c9b58a !important;
            }
          `}</style>

          <div
            style={{
              width: "100%",
              boxSizing: "border-box",
              border: "1px solid #242424",
              background: "#0b0b0b",
              padding: "clamp(20px, 4vw, 32px)",
            }}
          >
            <div style={{ color: "#f4ead7", fontSize: "9px", letterSpacing: "2px", marginBottom: "10px" }}>
              MOON / {legalPage === "terms" ? "TERMOS DE USO" : legalPage === "privacy" ? "POLÍTICA DE PRIVACIDADE" : "POLÍTICA DE COOKIES"}
            </div>

            <h1 style={{ color: "#f4ead7", fontSize: "25px", fontWeight: "400", letterSpacing: "1px", margin: "0 0 10px" }}>
              {legalPage === "terms" ? "Termos de Uso" : legalPage === "privacy" ? "Política de Privacidade" : "Política de Cookies"}
            </h1>

            <div style={{ color: "#f4ead7", fontSize: "9px", letterSpacing: "1px", marginBottom: "26px" }}>
              ÚLTIMA ATUALIZAÇÃO: 14/09/2026
            </div>

            {legalPage === "terms" && (
              <div className="legal-document">
                <p>Bem-vindo à MOON. A MOON é uma plataforma digital de relacionamento e conexão social destinada exclusivamente a pessoas maiores de 18 anos.</p>
                <p>Ao acessar, criar uma conta ou utilizar a MOON, você declara que leu, compreendeu e concorda com estes Termos de Uso, com a Política de Privacidade e, quando aplicável, com a Política de Cookies.</p>

                <h2>1. SOBRE A MOON</h2>
                <p>A MOON permite que usuários criem perfis, adicionem fotografias, informem características pessoais, descubram pessoas próximas, utilizem filtros, curtam perfis, iniciem conversas, bloqueiem usuários, denunciem perfis e utilizem recursos pagos, como o Boost.</p>
                <p>A plataforma poderá modificar, adicionar ou remover funcionalidades ao longo do tempo. Nenhuma funcionalidade específica constitui obrigação de disponibilidade permanente.</p>

                <h2>2. REQUISITO DE IDADE</h2>
                <p>A MOON é destinada exclusivamente a pessoas com 18 anos ou mais. Ao criar ou utilizar uma conta, você declara possuir pelo menos 18 anos.</p>
                <p>É proibido utilizar informações falsas para contornar essa restrição. Caso seja identificada uma conta pertencente a pessoa menor de 18 anos, ela poderá ser suspensa ou encerrada.</p>

                <h2>3. CRIAÇÃO E SEGURANÇA DA CONTA</h2>
                <p>O usuário deve fornecer informações verdadeiras, atuais e completas. A conta é pessoal e não deve ser vendida, transferida, compartilhada ou utilizada em nome de outra pessoa.</p>
                <p>O usuário é responsável pela segurança de suas credenciais e deverá comunicar a MOON caso suspeite de acesso não autorizado.</p>

                <h2>4. PERFIL E AUTENTICIDADE</h2>
                <p>O perfil poderá conter nome ou nome de exibição, data de nascimento, fotografias, biografia, identidade, sexualidade, posição, disponibilidade e informações de localização utilizadas para recursos de proximidade.</p>
                <p>O usuário declara possuir os direitos necessários sobre as fotografias e conteúdos publicados. É proibido criar perfis falsos, utilizar fotografias de terceiros para se passar por outra pessoa ou fornecer informações fraudulentas.</p>

                <h2>5. DESCOBERTA E LOCALIZAÇÃO</h2>
                <p>A MOON poderá utilizar a localização autorizada pelo usuário para calcular proximidade e apresentar pessoas dentro dos critérios de descoberta. A localização apresentada pode ser aproximada e a MOON não garante precisão absoluta.</p>

                <h2>6. CURTIDAS E CONVERSAS</h2>
                <p>A MOON permite curtidas e conversas entre usuários conforme as funcionalidades disponíveis. Uma curtida ou conversa não significa que a MOON endosse, recomende ou garanta a identidade, comportamento, intenção ou segurança de qualquer usuário.</p>
                <p>As comunicações são interações entre usuários. A MOON não é parte dessas interações e não garante sua autenticidade, qualidade ou resultado.</p>

                <h2>7. ENCONTROS PRESENCIAIS</h2>
                <p>A MOON não organiza nem garante encontros presenciais. Caso usuários decidam se encontrar fora da plataforma, essa decisão é exclusivamente deles.</p>
                <p>Recomendamos encontros em locais públicos, comunicação com alguém de confiança e cautela ao compartilhar informações pessoais.</p>

                <h2>8. CONDUTAS PROIBIDAS</h2>
                <p>É proibido utilizar a MOON para assédio, perseguição, intimidação, ameaças, fraude, falsidade de identidade, spam, golpes, conteúdo ilegal, exploração sexual, qualquer conteúdo envolvendo menores de idade, discurso de ódio ou discriminação ilícita.</p>
                <p>É expressamente proibido publicar ou enviar fotos, vídeos ou outros conteúdos que promovam ou exibam armas de forma ameaçadora, drogas ilícitas, violência explícita, crueldade, atividades criminosas ou anúncios de prostituição, oferta ou intermediação de serviços sexuais pagos. Também são proibidos aliciamento, exploração, tráfico de pessoas e qualquer conteúdo que coloque usuários em risco.</p>
                <p>Também é proibido tentar burlar sistemas de segurança, acessar contas de terceiros, utilizar bots sem autorização, realizar scraping não autorizado ou interferir no funcionamento da plataforma. Conteúdos e contas que violem estas regras poderão ser removidos ou suspensos após análise.</p>

                <h2>9. DENÚNCIAS, BLOQUEIOS E MODERAÇÃO</h2>
                <p>A MOON disponibiliza mecanismos para denúncia e bloqueio. As denúncias poderão ser analisadas pela equipe responsável pela plataforma.</p>
                <p>Dependendo da situação, a MOON poderá não tomar medidas, solicitar informações adicionais, emitir advertência, remover conteúdo, limitar funcionalidades, suspender ou banir uma conta.</p>

                <h2>10. SUSPENSÃO E BANIMENTO</h2>
                <p>A MOON poderá suspender ou banir contas que violem estes Termos, apresentem comportamento abusivo, pratiquem fraude, criem perfis falsos, utilizem a plataforma de maneira ilegal ou representem risco à comunidade.</p>
                <p>Uma conta banida poderá perder o acesso à plataforma. Não é permitido criar uma nova conta para contornar um banimento.</p>

                <h2>11. CONTEÚDO DO USUÁRIO</h2>
                <p>O usuário mantém seus direitos sobre os conteúdos publicados. Ao publicar conteúdo, concede à MOON uma licença limitada, não exclusiva e necessária para hospedar, armazenar, reproduzir tecnicamente, processar e disponibilizar esse conteúdo dentro da operação da plataforma.</p>
                <p>A MOON não adquire a propriedade das fotografias ou demais conteúdos do usuário.</p>

                <h2>12. BOOST E RECURSOS PAGOS</h2>
                <p>A MOON poderá disponibilizar recursos pagos, incluindo o Boost. O Boost poderá aumentar temporariamente a exposição de um perfil conforme as regras apresentadas no momento da contratação.</p>
                <p>A compra não garante curtidas, conversas, matches, visualizações específicas, encontros ou qualquer resultado determinado.</p>
                <p>Preços, duração e condições serão apresentados antes da confirmação. Pagamentos poderão ser processados por provedores especializados, como o Mercado Pago.</p>

                <h2>13. DISPONIBILIDADE</h2>
                <p>A MOON buscará manter a plataforma disponível, mas podem ocorrer manutenções, atualizações, falhas técnicas, indisponibilidade de serviços de terceiros ou outros eventos fora de seu controle.</p>

                <h2>14. PROPRIEDADE INTELECTUAL</h2>
                <p>A marca MOON, identidade visual, nome, logotipo, interface, código, textos e elementos próprios da plataforma são protegidos pela legislação aplicável. É proibida sua reprodução ou exploração comercial não autorizada.</p>

                <h2>15. PRIVACIDADE</h2>
                <p>O tratamento de dados pessoais é descrito na Política de Privacidade da MOON, que integra estes Termos.</p>

                <h2>16. RESPONSABILIDADE</h2>
                <p>A MOON fornece uma plataforma de conexão entre usuários. Não garante a autenticidade de todos os perfis, a intenção dos usuários, a qualidade das conversas, a compatibilidade entre pessoas ou a segurança de interações realizadas fora da plataforma.</p>
                <p>Nada nestes Termos tem por objetivo excluir direitos que não possam ser legalmente excluídos.</p>

                <h2>17. ENCERRAMENTO DA CONTA</h2>
                <p>O usuário poderá solicitar o encerramento da conta pelas funcionalidades disponibilizadas. A exclusão de dados observará a legislação aplicável, obrigações legais, necessidades de segurança e demais hipóteses que permitam ou exijam conservação.</p>

                <h2>18. ALTERAÇÕES</h2>
                <p>A MOON poderá atualizar estes Termos para refletir mudanças na plataforma, legislação, segurança ou modelo de negócio. Alterações relevantes poderão ser comunicadas por meios razoáveis.</p>

                <h2>19. LEGISLAÇÃO APLICÁVEL</h2>
                <p>Estes Termos serão interpretados de acordo com as leis da República Federativa do Brasil, observadas as regras aplicáveis de proteção ao consumidor.</p>

                <h2>20. CONTATO</h2>
                <p><strong>Responsável:</strong> APL AGENCIA</p>
                <p><strong>CNPJ:</strong> 52.405.299/0001-68</p>
                <p><strong>Endereço:</strong> Florianópolis, SC, Vargem do Bom Jesus</p>
                <p><strong>E-mail:</strong> moonapp04@gmail.com</p>
              </div>
            )}

            {legalPage === "privacy" && (
              <div className="legal-document">
                <p>A MOON respeita a privacidade de seus usuários. Esta Política explica como coletamos, utilizamos, armazenamos, protegemos e compartilhamos dados pessoais no contexto da utilização da plataforma, observando a legislação brasileira aplicável, especialmente a Lei Geral de Proteção de Dados Pessoais (LGPD).</p>

                <h2>1. CONTROLADOR</h2>
                <p><strong>Responsável:</strong> APL AGENCIA</p>
                <p><strong>CNPJ:</strong> 52.405.299/0001-68</p>
                <p><strong>Endereço:</strong> Florianópolis, SC, Vargem do Bom Jesus</p>
                <p><strong>E-mail:</strong> moonapp04@gmail.com</p>

                <h2>2. DADOS QUE PODEMOS TRATAR</h2>
                <p>Podemos tratar dados de cadastro, como nome ou nome de exibição, e-mail, telefone quando utilizado, data de nascimento e informações necessárias à autenticação.</p>
                <p>Também podemos tratar dados do perfil, como fotografias, biografia, identidade, sexualidade, posição e disponibilidade.</p>
                <p>Podemos tratar dados de localização, como latitude, longitude e informações necessárias para calcular distância aproximada.</p>
                <p>Também podem ser tratados dados de utilização, incluindo atividade recente, curtidas, conversas, bloqueios, denúncias e informações relacionadas à segurança e moderação.</p>

                <h2>3. DADOS PESSOAIS SENSÍVEIS</h2>
                <p>Algumas informações utilizadas na MOON podem se enquadrar como dados pessoais sensíveis, especialmente informações relacionadas à sexualidade. Essas informações são tratadas para permitir o funcionamento das funcionalidades de perfil e descoberta, com observância da base legal adequada e das exigências aplicáveis aos dados sensíveis.</p>

                <h2>4. FINALIDADES</h2>
                <p>Os dados podem ser utilizados para criar e administrar contas, autenticar usuários, permitir recuperação de acesso, operar descoberta e filtros, calcular proximidade, permitir curtidas e conversas, realizar bloqueios, analisar denúncias, prevenir abusos e fraudes, aplicar medidas de moderação, processar pagamentos e cumprir obrigações legais.</p>

                <h2>5. LOCALIZAÇÃO</h2>
                <p>Quando autorizada, a localização poderá ser utilizada para calcular distância e encontrar usuários próximos. A localização exata não é destinada à exibição pública no perfil. A distância apresentada pode ser aproximada.</p>

                <h2>6. VISIBILIDADE DO PERFIL</h2>
                <p>Determinadas informações poderão ser disponibilizadas a outros usuários, como nome de exibição, idade, fotografias, biografia, informações selecionadas do perfil, disponibilidade e distância aproximada.</p>

                <h2>7. CONVERSAS E DENÚNCIAS</h2>
                <p>As mensagens são tratadas para entrega, armazenamento, sincronização, segurança, prevenção de abuso e cumprimento de obrigações. Informações relacionadas a denúncias poderão ser tratadas para investigação, segurança, prevenção de reincidência e moderação.</p>

                <h2>8. COMPARTILHAMENTO</h2>
                <p>Podemos compartilhar dados com prestadores necessários à operação da MOON, incluindo fornecedores de infraestrutura, autenticação, banco de dados, pagamentos e serviços técnicos.</p>
                <p>Atualmente, a infraestrutura poderá envolver serviços como Supabase e o processamento de pagamentos poderá envolver o Mercado Pago. Também poderemos compartilhar informações quando exigido por lei, ordem judicial, autoridade competente, prevenção de fraude, proteção da segurança ou exercício regular de direitos.</p>

                <h2>9. TRANSFERÊNCIA INTERNACIONAL</h2>
                <p>Dependendo da infraestrutura e dos prestadores utilizados, determinados dados poderão ser processados ou armazenados fora do Brasil. Quando aplicável, serão observados os mecanismos e requisitos previstos na legislação brasileira.</p>

                <h2>10. SEGURANÇA</h2>
                <p>A MOON adota medidas técnicas e organizacionais destinadas a proteger os dados contra acesso não autorizado, perda, destruição, alteração ou divulgação indevida. Nenhum sistema conectado à internet, entretanto, pode garantir segurança absoluta.</p>

                <h2>11. RETENÇÃO</h2>
                <p>Os dados serão mantidos pelo período necessário às finalidades descritas nesta Política. Após o encerramento da conta, determinadas informações poderão ser eliminadas ou anonimizadas, sem prejuízo de dados que devam ser conservados para cumprimento de obrigação legal, segurança, prevenção de fraude ou exercício regular de direitos.</p>

                <h2>12. DIREITOS DO TITULAR</h2>
                <p>Nos termos da LGPD, o titular poderá exercer direitos como confirmação da existência de tratamento, acesso, correção, atualização, informações sobre tratamento e compartilhamentos, eliminação quando aplicável, portabilidade nos termos da regulamentação, oposição quando aplicável e revogação de consentimento quando essa for a base utilizada.</p>

                <h2>13. COMO EXERCER SEUS DIREITOS</h2>
                <p>Solicitações relacionadas à privacidade podem ser encaminhadas para <strong>moonapp04@gmail.com</strong>. O pedido poderá estar sujeito às limitações e requisitos previstos na legislação.</p>

                <h2>14. MENORES DE IDADE</h2>
                <p>A MOON não é destinada a menores de 18 anos. Caso seja identificada uma conta pertencente a menor de idade, ela poderá ser encerrada e as medidas necessárias serão adotadas em relação aos dados correspondentes.</p>

                <h2>15. ALTERAÇÕES</h2>
                <p>Esta Política poderá ser atualizada para refletir mudanças na plataforma, legislação, fornecedores, segurança ou práticas de tratamento. Alterações relevantes poderão ser comunicadas por meios adequados.</p>

                <h2>16. CONTATO</h2>
                <p><strong>Responsável:</strong> APL AGENCIA</p>
                <p><strong>CNPJ:</strong> 52.405.299/0001-68</p>
                <p><strong>Endereço:</strong> Florianópolis, SC, Vargem do Bom Jesus</p>
                <p><strong>E-mail de privacidade:</strong> moonapp04@gmail.com</p>
              </div>
            )}

            {legalPage === "cookies" && (
              <div className="legal-document">
                <p>A MOON utiliza cookies e tecnologias semelhantes quando necessários para autenticação, segurança, funcionamento e melhoria da plataforma.</p>

                <h2>1. O QUE SÃO COOKIES?</h2>
                <p>Cookies são pequenos arquivos ou identificadores armazenados no dispositivo do usuário, ou tecnologias semelhantes, utilizados para permitir determinadas funcionalidades e reconhecer informações relacionadas à sessão ou preferências.</p>

                <h2>2. COOKIES NECESSÁRIOS</h2>
                <p>São tecnologias necessárias para o funcionamento da plataforma, incluindo manutenção de sessão autenticada, segurança, prevenção de atividades indevidas e funcionamento de recursos essenciais.</p>

                <h2>3. COOKIES DE FUNCIONALIDADE</h2>
                <p>Podem ser utilizados para lembrar determinadas preferências e facilitar a utilização da MOON.</p>

                <h2>4. COOKIES ANALÍTICOS</h2>
                <p>Caso serviços de análise sejam adicionados à plataforma, poderão ser utilizadas tecnologias para compreender uso, desempenho, erros e funcionalidades acessadas. A MOON atualizará esta Política quando houver inclusão relevante desses serviços.</p>

                <h2>5. COOKIES DE PUBLICIDADE</h2>
                <p>Caso tecnologias de publicidade ou marketing sejam utilizadas futuramente, esta Política será atualizada e, quando necessário, será disponibilizado mecanismo adequado de gerenciamento de consentimento.</p>

                <h2>6. TECNOLOGIAS DE TERCEIROS</h2>
                <p>Serviços de terceiros utilizados na operação da MOON poderão empregar suas próprias tecnologias, de acordo com suas políticas. A utilização efetiva dependerá da configuração da plataforma.</p>

                <h2>7. GERENCIAMENTO</h2>
                <p>O usuário poderá gerenciar cookies por meio das configurações do navegador. A desativação de tecnologias necessárias poderá prejudicar ou impedir determinadas funcionalidades.</p>

                <h2>8. RETENÇÃO</h2>
                <p>Cookies podem possuir diferentes períodos de retenção. Alguns existem somente durante a sessão, enquanto outros podem permanecer por período determinado conforme sua finalidade.</p>

                <h2>9. ALTERAÇÕES</h2>
                <p>Esta Política poderá ser atualizada quando forem adicionadas novas tecnologias, fornecedores ou funcionalidades relacionadas a cookies.</p>

                <h2>10. CONTATO</h2>
                <p><strong>Responsável:</strong> APL AGENCIA</p>
                <p><strong>CNPJ:</strong> 52.405.299/0001-68</p>
                <p><strong>Endereço:</strong> Florianópolis, SC, Vargem do Bom Jesus</p>
                <p><strong>E-mail:</strong> moonapp04@gmail.com</p>
              </div>
            )}
          </div>

          <div style={{ display: "flex", justifyContent: "center", marginTop: "30px" }}>
            <button
              className="back-button"
              type="button"
              onClick={() => { setLegalPage(null); setMessage(""); }}
            >
              VOLTAR
            </button>
          </div>
        </div>
        </section>
      )}

      {screen === "support" && (
        <main className="moon-page" onLoad={loadUserSupportTickets}>
          <section className="moon-panel" style={{ maxWidth: "700px", margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", marginBottom: "28px", flexWrap: "wrap" }}>
              <div>
                <div className="moon-eyebrow">MOON</div>
                <h1>Suporte</h1>
                <p>Estamos aqui para ajudar.</p>
              </div>

              <button
                type="button"
                onClick={() => { setScreen("settings"); setMessage(""); }}
                style={{
                  padding: "10px 18px",
                  borderRadius: "999px",
                  border: "1px solid rgba(214, 185, 125, 0.28)",
                  background: "transparent",
                  color: "#d6b97d",
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.16em",
                  cursor: "pointer",
                }}
              >
                ← VOLTAR
              </button>
            </div>

            <form onSubmit={handleSubmitSupportTicket} style={{ display: "grid", gap: "16px" }}>
              <label style={{ display: "grid", gap: "8px" }}>
                <span style={{ color: "#f4ead7", fontSize: "10px", letterSpacing: "1.6px" }}>
                  CATEGORIA
                </span>
                <select
                  value={supportForm.category}
                  onChange={(event) =>
                    setSupportForm((current) => ({
                      ...current,
                      category: event.target.value,
                    }))
                  }
                  disabled={supportSubmitting}
                  style={{
                    width: "100%",
                    minHeight: "48px",
                    padding: "0 14px",
                    border: "1px solid #242424",
                    borderRadius: "10px",
                    background: "#090909",
                    color: "#f4ead7",
                    fontSize: "12px",
                    outline: "none",
                  }}
                >
                  <option value="account">Problema com minha conta</option>
                  <option value="app">Problema no aplicativo</option>
                  <option value="security">Segurança</option>
                  <option value="report">Denúncia</option>
                  <option value="privacy">Privacidade</option>
                  <option value="question">Dúvida</option>
                  <option value="other">Outro assunto</option>
                </select>
              </label>

              <label style={{ display: "grid", gap: "8px" }}>
                <span style={{ color: "#f4ead7", fontSize: "10px", letterSpacing: "1.6px" }}>
                  ASSUNTO
                </span>
                <input
                  type="text"
                  value={supportForm.subject}
                  onChange={(event) =>
                    setSupportForm((current) => ({
                      ...current,
                      subject: event.target.value.slice(0, 120),
                    }))
                  }
                  maxLength={120}
                  placeholder="Ex.: Não consigo entrar na minha conta"
                  disabled={supportSubmitting}
                  style={{
                    width: "100%",
                    minHeight: "48px",
                    padding: "0 14px",
                    border: "1px solid #242424",
                    borderRadius: "10px",
                    background: "#090909",
                    color: "#f4ead7",
                    fontSize: "12px",
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                />
                <div style={{ display: "flex", justifyContent: "flex-end", color: "#f4ead7", fontSize: "9px", letterSpacing: "0.8px" }}>
                  {supportForm.subject.length}/120
                </div>
              </label>

              <label style={{ display: "grid", gap: "8px" }}>
                <span style={{ color: "#f4ead7", fontSize: "10px", letterSpacing: "1.6px" }}>
                  DESCRIÇÃO
                </span>
                <textarea
                  value={supportForm.description}
                  onChange={(event) =>
                    setSupportForm((current) => ({
                      ...current,
                      description: event.target.value.slice(0, 3000),
                    }))
                  }
                  maxLength={3000}
                  rows={8}
                  placeholder="Descreva sua dúvida ou o problema com o máximo de detalhes possível."
                  disabled={supportSubmitting}
                  style={{
                    width: "100%",
                    padding: "14px",
                    border: "1px solid #242424",
                    borderRadius: "10px",
                    background: "#090909",
                    color: "#f4ead7",
                    fontSize: "12px",
                    lineHeight: "1.6",
                    outline: "none",
                    resize: "vertical",
                    boxSizing: "border-box",
                    fontFamily: "inherit",
                  }}
                />
                <div style={{ display: "flex", justifyContent: "flex-end", color: "#f4ead7", fontSize: "9px", letterSpacing: "0.8px" }}>
                  {supportForm.description.length}/3000
                </div>
              </label>

              <div style={{ marginTop: "4px", padding: "14px", border: "1px solid #242424", background: "#090909", color: "#f4ead7", fontSize: "10px", lineHeight: "1.6" }}>
                Envie apenas informações necessárias para que nossa equipe consiga entender e resolver sua solicitação.
              </div>

              <button
                type="submit"
                disabled={supportSubmitting}
                style={{
                  width: "100%",
                  minHeight: "50px",
                  border: "1px solid #c9b58a",
                  borderRadius: "10px",
                  background: "#15130f",
                  color: "#c9b58a",
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "1.6px",
                  cursor: supportSubmitting ? "default" : "pointer",
                  opacity: supportSubmitting ? 0.6 : 1,
                }}
              >
                {supportSubmitting ? "ENVIANDO..." : "ENVIAR CHAMADO"}
              </button>
            </form>

            <div style={{ marginTop: "34px", paddingTop: "26px", borderTop: "1px solid rgba(255,255,255,.08)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginBottom: "14px", flexWrap: "wrap" }}>
                <div>
                  <div style={{ color: "#d6b97d", fontSize: "9px", letterSpacing: ".16em" }}>MEUS CHAMADOS</div>
                  <div style={{ color: "#f4ead7", fontSize: "10px", marginTop: "5px" }}>Acompanhe suas solicitações e respostas da equipe.</div>
                </div>
                <button
                  type="button"
                  onClick={loadUserSupportTickets}
                  disabled={userSupportLoading}
                  style={{
                    padding: "9px 13px",
                    borderRadius: "999px",
                    border: "1px solid rgba(214,185,125,.25)",
                    background: "transparent",
                    color: "#d6b97d",
                    fontSize: "9px",
                    letterSpacing: ".12em",
                    cursor: userSupportLoading ? "default" : "pointer",
                    opacity: userSupportLoading ? .6 : 1,
                  }}
                >
                  {userSupportLoading ? "ATUALIZANDO..." : "ATUALIZAR"}
                </button>
              </div>

              {userSupportLoading && userSupportTickets.length === 0 ? (
                <div style={{ color: "#f4ead7", fontSize: "10px", padding: "18px 0" }}>Carregando seus chamados...</div>
              ) : userSupportTickets.length === 0 ? (
                <div style={{ border: "1px solid rgba(255,255,255,.08)", borderRadius: "12px", padding: "22px", color: "#f4ead7", fontSize: "10px", lineHeight: "1.6" }}>
                  Você ainda não abriu nenhum chamado.
                </div>
              ) : (
                <div style={{ display: "grid", gap: "10px" }}>
                  {userSupportTickets.map((ticket) => {
                    const statusLabel = ticket.status === "open"
                      ? "ABERTO"
                      : ticket.status === "in_progress"
                        ? "EM ANÁLISE"
                        : ticket.status === "answered"
                          ? "RESPONDIDO"
                          : "RESOLVIDO";

                    const categoryLabel = {
                      account: "CONTA", app: "APLICATIVO", security: "SEGURANÇA", report: "DENÚNCIA",
                      privacy: "PRIVACIDADE", question: "DÚVIDA", other: "OUTRO",
                    }[ticket.category] || "OUTRO";

                    return (
                      <article key={ticket.id} style={{ border: "1px solid rgba(255,255,255,.09)", borderRadius: "12px", padding: "16px", background: "rgba(255,255,255,.02)" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "flex-start", flexWrap: "wrap" }}>
                          <div>
                            <div style={{ color: "#f4ead7", fontSize: "12px", fontWeight: 600 }}>{ticket.subject}</div>
                            <div style={{ color: "#f4ead7", fontSize: "9px", marginTop: "6px", letterSpacing: ".08em" }}>
                              {categoryLabel} · {ticket.created_at ? new Date(ticket.created_at).toLocaleString("pt-BR") : ""}
                            </div>
                          </div>
                          <span style={{ padding: "6px 9px", borderRadius: "999px", border: "1px solid rgba(214,185,125,.22)", color: "#d6b97d", fontSize: "8px", letterSpacing: ".12em", whiteSpace: "nowrap" }}>
                            {statusLabel}
                          </span>
                        </div>

                        <div style={{ marginTop: "14px", padding: "12px", background: "#090909", border: "1px solid #202020", color: "#aaa49a", fontSize: "10px", lineHeight: "1.65", whiteSpace: "pre-wrap" }}>
                          {ticket.description}
                        </div>

                        {ticket.admin_response ? (
                          <div style={{ marginTop: "12px", padding: "13px", background: "rgba(214,185,125,.045)", border: "1px solid rgba(214,185,125,.16)" }}>
                            <div style={{ color: "#d6b97d", fontSize: "8px", letterSpacing: ".14em", marginBottom: "7px" }}>RESPOSTA DA EQUIPE</div>
                            <div style={{ color: "#e0d9cd", fontSize: "10px", lineHeight: "1.7", whiteSpace: "pre-wrap" }}>{ticket.admin_response}</div>
                          </div>
                        ) : (
                          <div style={{ marginTop: "10px", color: "#f4ead7", fontSize: "9px" }}>A equipe ainda não respondeu este chamado.</div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        </main>
      )}

      {/* CONFIGURAÇÕES */}

      {screen === "admin" && isAdmin && (
        <main className="moon-page">
          <section className="moon-panel" style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", marginBottom: "24px", flexWrap: "wrap" }}>
              <div><div className="moon-eyebrow">MOON</div><h1>Painel Administrativo</h1><p>Acompanhe a atividade da plataforma em um só lugar.</p></div>
              <button
                type="button"
                onClick={() => setScreen("profile")}
                style={{
                  padding: "10px 18px",
                  borderRadius: "999px",
                  border: "1px solid rgba(214, 185, 125, 0.28)",
                  background: "transparent",
                  color: "#d6b97d",
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.16em",
                  cursor: "pointer",
                }}
              >
                ← VOLTAR
              </button>
            </div>
            {adminLoading ? <p>Carregando dados do painel...</p> : adminStats ? (
              <>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "14px" }}>
                  {[["USUÁRIOS",adminStats.totalUsers],["ATIVOS",adminStats.activeUsers],["CURTIDAS",adminStats.likes],["CONVERSAS",adminStats.conversations],["MENSAGENS",adminStats.messages],["DENÚNCIAS",adminStats.reports],["SUPORTE",adminStats.support || 0],["AVALIAÇÕES",adminRatings.length],["BLOQUEIOS",adminStats.blocks]].map(([label,value]) => (
                    <div
                      key={label}
                      onClick={label === "DENÚNCIAS" ? async () => {
                        setScreen("adminReports");
                        await loadAdminReports();
                      } : label === "SUPORTE" ? async () => {
                        await openAdminSupport();
                      } : label === "AVALIAÇÕES" ? async () => {
                        setScreen("adminRatings");
                        await loadAdminRatings();
                      } : undefined}
                      style={{
                        border: label === "DENÚNCIAS" || label === "SUPORTE" || label === "AVALIAÇÕES" ? "1px solid rgba(214, 185, 125, .38)" : "1px solid rgba(255,255,255,.12)",
                        borderRadius: "14px",
                        padding: "18px",
                        background: label === "DENÚNCIAS" || label === "SUPORTE" || label === "AVALIAÇÕES" ? "rgba(214, 185, 125, .055)" : "rgba(255,255,255,.035)",
                        cursor: label === "DENÚNCIAS" || label === "SUPORTE" || label === "AVALIAÇÕES" ? "pointer" : "default",
                        transition: "border-color .2s ease, background .2s ease",
                      }}
                    >
                      <div style={{ fontSize: "11px", letterSpacing: ".14em", opacity: .65, marginBottom: "9px" }}>{label}</div>
                      <strong style={{ fontSize: "28px" }}>{value}</strong>
                      {label === "DENÚNCIAS" && <div style={{ marginTop: "8px", color: "#d6b97d", fontSize: "9px", letterSpacing: ".12em" }}>VER DENÚNCIAS →</div>}
                      {label === "SUPORTE" && <div style={{ marginTop: "8px", color: "#d6b97d", fontSize: "9px", letterSpacing: ".12em" }}>VER CHAMADOS →</div>}
                      {label === "AVALIAÇÕES" && <div style={{ marginTop: "8px", color: "#d6b97d", fontSize: "9px", letterSpacing: ".12em" }}>VER AVALIAÇÕES →</div>}
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: "28px", padding: "20px", borderRadius: "16px", border: "1px solid rgba(214,185,125,.18)", background: "rgba(214,185,125,.035)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap", marginBottom: "16px" }}>
                    <div>
                      <div className="moon-eyebrow">ADMINISTRAÇÃO</div>
                      <h2 style={{ margin: "6px 0 4px" }}>🚀 Boost de perfis</h2>
                      <p style={{ margin: 0 }}>Impulsione um perfil manualmente na descoberta.</p>
                    </div>
                    <button type="button" onClick={() => { setScreen("adminBoosts"); loadAdminBoosts(); }} style={{ padding: "10px 16px", borderRadius: "999px", border: "1px solid rgba(214,185,125,.32)", background: "rgba(214,185,125,.07)", color: "#d6b97d", fontSize: "9px", fontWeight: 700, letterSpacing: ".13em", cursor: "pointer" }}>GERENCIAR BOOSTS →</button>
                  </div>
                </div>

                <div style={{ marginTop: "18px", padding: "20px", borderRadius: "16px", border: "1px solid rgba(214,185,125,.18)", background: "rgba(214,185,125,.035)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                    <div>
                      <div className="moon-eyebrow">ADMINISTRAÇÃO</div>
                      <h2 style={{ margin: "6px 0 4px" }}>👁 Viu Você</h2>
                      <p style={{ margin: 0 }}>Conceda acesso temporário ou permanente ao recurso de visitantes do perfil.</p>
                    </div>
                    <button type="button" onClick={openAdminViewAccess} style={{ padding: "10px 16px", borderRadius: "10px", border: "1px solid rgba(214,185,125,.32)", background: "rgba(214,185,125,.07)", color: "#d6b97d", fontSize: "9px", fontWeight: 700, letterSpacing: ".13em", cursor: "pointer" }}>GERENCIAR ACESSOS →</button>
                  </div>
                </div>

                <div style={{ marginTop: "18px", padding: "20px", borderRadius: "16px", border: "1px solid rgba(214,185,125,.18)", background: "rgba(214,185,125,.035)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                    <div>
                      <div className="moon-eyebrow">ADMINISTRAÇÃO</div>
                      <h2 style={{ margin: "6px 0 4px" }}>📅 Eventos</h2>
                      <p style={{ margin: 0 }}>Publique e atualize os eventos exibidos na MOON em tempo real.</p>
                    </div>
                    <button type="button" onClick={async () => { setScreen("adminEvents"); await loadAdminEvents(); }} style={{ padding: "10px 16px", borderRadius: "10px", border: "1px solid rgba(214,185,125,.32)", background: "rgba(214,185,125,.07)", color: "#d6b97d", fontSize: "9px", fontWeight: 700, letterSpacing: ".13em", cursor: "pointer" }}>GERENCIAR EVENTOS →</button>
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "center", marginTop: "28px" }}>
                  <button
                    type="button"
                    onClick={loadAdminStats}
                    style={{
                      padding: "11px 20px",
                      borderRadius: "999px",
                      border: "1px solid rgba(214, 185, 125, 0.32)",
                      background: "rgba(214, 185, 125, 0.06)",
                      color: "#d6b97d",
                      fontSize: "10px",
                      fontWeight: 600,
                      letterSpacing: "0.15em",
                      cursor: "pointer",
                    }}
                  >
                    ↻ ATUALIZAR DADOS
                  </button>
                </div>
              </>
            ) : <p>Nenhum dado disponível.</p>}
          </section>
        </main>
      )}

      {screen === "adminViewAccess" && isAdmin && (
        <main className="moon-page">
          <section className="moon-panel" style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", marginBottom: "24px", flexWrap: "wrap" }}>
              <div><div className="moon-eyebrow">MOON</div><h1>Viu Você</h1><p>Conceda o acesso ao recurso por 30 dias ou permanentemente.</p></div>
              <button type="button" onClick={() => setScreen("admin")} style={{ padding: "10px 18px", borderRadius: "10px", border: "1px solid rgba(214,185,125,.28)", background: "transparent", color: "#d6b97d", fontSize: "10px", fontWeight: 600, letterSpacing: ".16em", cursor: "pointer" }}>← VOLTAR</button>
            </div>
            <div style={{ padding: "18px", border: "1px solid rgba(255,255,255,.10)", borderRadius: "14px", background: "rgba(255,255,255,.025)" }}>
              <div style={{ color: "#d6b97d", fontSize: "9px", letterSpacing: ".14em", marginBottom: "10px" }}>CONCEDER ACESSO</div>
              <input value={adminViewAccessSearch} onChange={(event) => searchAdminViewAccessProfiles(event.target.value)} placeholder="Buscar por nome ou ID..." style={{ width: "100%", boxSizing: "border-box", padding: "13px 14px", borderRadius: "10px", border: "1px solid rgba(255,255,255,.12)", background: "#0b0b0b", color: "#eee", outline: "none" }} />
              {adminViewAccessProfiles.length > 0 && (
                <div style={{ marginTop: "8px", display: "grid", gap: "6px" }}>
                  {adminViewAccessProfiles.map((profile) => (
                    <button key={profile.id} type="button" onClick={() => { setAdminViewAccessSelectedProfile(profile); setAdminViewAccessProfiles([]); setAdminViewAccessSearch(profile.name || ""); }} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px", borderRadius: "10px", border: "1px solid rgba(255,255,255,.08)", background: "#0d0d0d", color: "#eee", cursor: "pointer", textAlign: "left" }}>
                      <div style={{ width: "34px", height: "34px", borderRadius: "50%", background: "#1b1b1b", display: "flex", alignItems: "center", justifyContent: "center", color: "#d6b97d", fontSize: "12px" }}>{profile.name?.charAt(0)?.toUpperCase() || "P"}</div>
                      <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}><strong>{profile.name || "Perfil"}</strong><small style={{ color: "#f4ead7", fontSize: "9px" }}>{profile.id}</small></span>
                    </button>
                  ))}
                </div>
              )}
              {adminViewAccessSelectedProfile && <div style={{ marginTop: "10px", color: "#d6b97d", fontSize: "10px" }}>Selecionado: <strong>{adminViewAccessSelectedProfile.name || "Perfil"}</strong>{` · ${adminViewAccessSelectedProfile.id}`}</div>}
              <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap", marginTop: "14px" }}>
                <select value={adminViewAccessDuration} onChange={(event) => setAdminViewAccessDuration(event.target.value)} style={{ padding: "12px", borderRadius: "10px", border: "1px solid rgba(255,255,255,.12)", background: "#0b0b0b", color: "#eee" }}><option value="30">30 dias</option><option value="permanent">Permanente</option></select>
                <button type="button" onClick={grantAdminViewAccess} disabled={!adminViewAccessSelectedProfile || adminViewAccessSaving} style={{ padding: "12px 18px", borderRadius: "10px", border: "1px solid rgba(214,185,125,.35)", background: "rgba(214,185,125,.09)", color: "#d6b97d", fontSize: "9px", fontWeight: 700, letterSpacing: ".13em", cursor: adminViewAccessSaving ? "default" : "pointer", opacity: !adminViewAccessSelectedProfile || adminViewAccessSaving ? .5 : 1 }}>{adminViewAccessSaving ? "CONCEDENDO..." : "CONCEDER ACESSO"}</button>
              </div>
            </div>
            <div style={{ marginTop: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}><h2 style={{ margin: 0 }}>Acessos concedidos</h2><button type="button" onClick={loadAdminViewAccess} style={{ background: "transparent", border: 0, color: "#d6b97d", cursor: "pointer", fontSize: "10px" }}>↻ ATUALIZAR</button></div>
              {adminViewAccessLoading ? <p>Carregando acessos...</p> : adminViewAccessRecords.length === 0 ? <p>Nenhum acesso registrado.</p> : (
                <div style={{ display: "grid", gap: "10px" }}>
                  {adminViewAccessRecords.map((access) => {
                    const active = access.access_type === "permanent" || (access.expires_at && new Date(access.expires_at).getTime() > Date.now());
                    return <article key={access.id} style={{ padding: "14px", borderRadius: "12px", border: "1px solid rgba(255,255,255,.09)", background: "rgba(255,255,255,.02)" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
                        <div><strong>{access.user_name || access.user_id}</strong><div style={{ color: "#f4ead7", fontSize: "9px", marginTop: "5px" }}>{access.access_type === "permanent" ? "Permanente" : access.expires_at ? `Até ${new Date(access.expires_at).toLocaleString("pt-BR")}` : "30 dias"}</div></div>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}><span style={{ color: active ? "#d6b97d" : "#777", fontSize: "9px", letterSpacing: ".1em" }}>{active ? "ATIVO" : "EXPIRADO"}</span>{active && <button type="button" onClick={() => revokeAdminViewAccess(access.user_id)} style={{ padding: "8px 12px", borderRadius: "10px", border: "1px solid rgba(255,255,255,.12)", background: "transparent", color: "#f4ead7", fontSize: "8px", cursor: "pointer" }}>REVOGAR</button>}</div>
                      </div>
                    </article>;
                  })}
                </div>
              )}
            </div>
          </section>
        </main>
      )}

      {screen === "adminBoosts" && isAdmin && (
        <main className="moon-page">
          <section className="moon-panel" style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", marginBottom: "24px", flexWrap: "wrap" }}>
              <div><div className="moon-eyebrow">MOON</div><h1>Boost administrativo</h1><p>Conceda boosts para o usuário ativar quando quiser.</p></div>
              <button type="button" onClick={() => setScreen("admin")} style={{ padding: "10px 18px", borderRadius: "999px", border: "1px solid rgba(214,185,125,.28)", background: "transparent", color: "#d6b97d", fontSize: "10px", fontWeight: 600, letterSpacing: ".16em", cursor: "pointer" }}>← VOLTAR</button>
            </div>

            <div style={{ padding: "18px", border: "1px solid rgba(255,255,255,.10)", borderRadius: "14px", background: "rgba(255,255,255,.025)" }}>
              <div style={{ color: "#d6b97d", fontSize: "9px", letterSpacing: ".14em", marginBottom: "10px" }}>CONCEDER BOOST</div>
              <input value={adminBoostSearch} onChange={(event) => searchAdminBoostProfiles(event.target.value)} placeholder="Buscar por nome, e-mail ou ID..." style={{ width: "100%", boxSizing: "border-box", padding: "13px 14px", borderRadius: "10px", border: "1px solid rgba(255,255,255,.12)", background: "#0b0b0b", color: "#eee", outline: "none" }} />
              {adminBoostProfiles.length > 0 && (
                <div style={{ marginTop: "8px", display: "grid", gap: "6px" }}>
                  {adminBoostProfiles.map((profile) => (
                    <button key={profile.id} type="button" onClick={() => { setAdminBoostSelectedProfile(profile); setAdminBoostProfiles([]); setAdminBoostSearch(profile.name || ""); }} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px", borderRadius: "10px", border: "1px solid rgba(255,255,255,.08)", background: "#0d0d0d", color: "#eee", cursor: "pointer", textAlign: "left" }}>
                      <div style={{ width: "34px", height: "34px", borderRadius: "50%", background: "#1b1b1b", display: "flex", alignItems: "center", justifyContent: "center", color: "#d6b97d", fontSize: "12px" }}>{profile.name?.charAt(0)?.toUpperCase() || "P"}</div>
                      <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}><strong>{profile.name || "Perfil"}</strong><small style={{ color: "#f4ead7", fontSize: "9px" }}>{profile.id}</small></span>
                    </button>
                  ))}
                </div>
              )}
              {adminBoostSelectedProfile && <div style={{ marginTop: "10px", color: "#d6b97d", fontSize: "10px" }}>Selecionado: <strong>{adminBoostSelectedProfile.name || "Perfil"}</strong>{` · ${adminBoostSelectedProfile.id}`}</div>}
              <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap", marginTop: "14px" }}>
                <select value={adminBoostDuration} onChange={(event) => setAdminBoostDuration(event.target.value)} style={{ padding: "12px", borderRadius: "10px", border: "1px solid rgba(255,255,255,.12)", background: "#0b0b0b", color: "#eee" }}>
                  <option value="1">1 hora</option><option value="3">3 horas</option><option value="5">5 horas</option>
                </select>
                <button type="button" onClick={createAdminBoost} disabled={!adminBoostSelectedProfile || adminBoostSaving} style={{ padding: "12px 18px", borderRadius: "999px", border: "1px solid rgba(214,185,125,.35)", background: "rgba(214,185,125,.09)", color: "#d6b97d", fontSize: "9px", fontWeight: 700, letterSpacing: ".13em", cursor: adminBoostSaving ? "default" : "pointer", opacity: !adminBoostSelectedProfile || adminBoostSaving ? .5 : 1 }}>{adminBoostSaving ? "CONCEDENDO..." : "CONCEDER BOOST"}</button>
              </div>
            </div>

            <div style={{ marginTop: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}><h2 style={{ margin: 0 }}>Boosts concedidos</h2><button type="button" onClick={loadAdminBoosts} style={{ background: "transparent", border: 0, color: "#d6b97d", cursor: "pointer", fontSize: "10px" }}>↻ ATUALIZAR</button></div>
              {adminBoostLoading ? <p>Carregando boosts...</p> : adminBoosts.length === 0 ? <p>Nenhum boost registrado.</p> : (
                <div style={{ display: "grid", gap: "10px" }}>
                  {adminBoosts.map((boost) => {
                    const activeNow = boost.status === "active" && boost.active && boost.expires_at && new Date(boost.expires_at).getTime() > Date.now();
                    const statusLabel = boost.status === "available"
                      ? "DISPONÍVEL"
                      : activeNow
                        ? "ATIVO"
                        : boost.status === "cancelled"
                          ? "CANCELADO"
                          : "ENCERRADO";
                    const statusColor = boost.status === "available" || activeNow ? "#d6b97d" : "#777";
                    return <article key={boost.id} style={{ padding: "14px", borderRadius: "12px", border: "1px solid rgba(255,255,255,.09)", background: "rgba(255,255,255,.02)" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
                        <div>
                          <strong>{boost.profile?.name || boost.user_id}</strong>
                          <div style={{ color: "#f4ead7", fontSize: "9px", marginTop: "5px" }}>Duração: {boost.duration_hours || 24}h{boost.status === "available" ? " • Aguardando ativação do usuário" : boost.expires_at ? ` • Até ${new Date(boost.expires_at).toLocaleString("pt-BR")}` : ""}</div>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <span style={{ color: statusColor, fontSize: "9px", letterSpacing: ".1em" }}>{statusLabel}</span>
                          {(boost.status === "available" || activeNow) && <button type="button" onClick={() => deactivateAdminBoost(boost.id)} style={{ padding: "8px 12px", borderRadius: "999px", border: "1px solid rgba(255,255,255,.12)", background: "transparent", color: "#f4ead7", fontSize: "8px", cursor: "pointer" }}>{boost.status === "available" ? "CANCELAR" : "ENCERRAR"}</button>}
                        </div>
                      </div>
                    </article>;
                  })}
                </div>
              )}
            </div>
          </section>
        </main>
      )}

      {screen === "adminEvents" && isAdmin && (
        <main className="moon-page">
          <section className="moon-panel" style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", marginBottom: "20px", flexWrap: "wrap" }}>
              <div>
                <div className="moon-eyebrow">MOON EVENTOS</div>
                <h1>Gestão de eventos</h1>
                <p>Eventos pagos por usuários ficam aguardando aprovação antes de aparecerem publicamente.</p>
              </div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <button type="button" onClick={loadAdminEvents} disabled={adminEventsLoading || adminEventActionLoading} style={{ padding: "10px 14px", borderRadius: "10px", border: "1px solid rgba(214,185,125,.28)", background: "transparent", color: "#d6b97d", fontSize: "9px", fontWeight: 600, letterSpacing: ".12em", cursor: "pointer" }}>↻ ATUALIZAR</button>
                <button type="button" onClick={() => setScreen("admin")} style={{ padding: "10px 18px", borderRadius: "10px", border: "1px solid rgba(214,185,125,.28)", background: "transparent", color: "#d6b97d", fontSize: "10px", fontWeight: 600, letterSpacing: ".16em", cursor: "pointer" }}>← VOLTAR</button>
              </div>
            </div>

            {message && (
              <div style={{ marginBottom: "16px", padding: "12px 14px", borderRadius: "10px", border: "1px solid rgba(201,181,138,.22)", background: "rgba(201,181,138,.05)", color: "#c9b58a", fontSize: "10px", lineHeight: "1.5" }}>{message}</div>
            )}

            {(() => {
              const pendingEvents = adminEvents.filter((event) => event.submission_type === "user" && event.approval_status === "pending");
              const approvedEvents = adminEvents.filter((event) => event.approval_status === "approved");
              const rejectedEvents = adminEvents.filter((event) => event.approval_status === "rejected");

              return (
                <>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "10px", marginBottom: "22px" }}>
                    {[
                      ["PENDENTES", pendingEvents.length, "#d6b97d"],
                      ["PUBLICADOS", approvedEvents.length, "#9bc7a5"],
                      ["REJEITADOS", rejectedEvents.length, "#d36b5f"],
                    ].map(([label, value, color]) => (
                      <div key={label} style={{ padding: "16px", borderRadius: "12px", border: "1px solid rgba(255,255,255,.08)", background: "rgba(255,255,255,.02)" }}>
                        <div style={{ color: "#f4ead7", fontSize: "8px", letterSpacing: ".14em" }}>{label}</div>
                        <div style={{ color, fontSize: "24px", fontWeight: 500, marginTop: "7px" }}>{value}</div>
                      </div>
                    ))}
                  </div>

                  <form onSubmit={saveAdminEvent} style={{ padding: "20px", borderRadius: "14px", border: "1px solid rgba(214,185,125,.18)", background: "rgba(214,185,125,.035)", marginBottom: "24px" }}>
                    <div className="moon-eyebrow" style={{ marginBottom: "14px" }}>NOVO EVENTO ADMIN</div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "12px" }}>
                      {[
                        ["title", "NOME DO EVENTO", "Ex.: MOON Sunset"],
                        ["location", "LOCAL", "Ex.: Centro, Florianópolis"],
                        ["starts_at", "INÍCIO", ""],
                        ["ends_at", "TÉRMINO", ""],
                        ["destination_url", "LINK", "https://..."],
                      ].map(([field, label, placeholder]) => (
                        <label key={field} style={{ display: "block" }}>
                          <div style={{ color: "#f4ead7", fontSize: "9px", letterSpacing: ".14em", marginBottom: "7px" }}>{label}</div>
                          <input type={field === "starts_at" || field === "ends_at" ? "datetime-local" : "text"} value={adminEventForm[field]} onChange={(event) => setAdminEventForm((current) => ({ ...current, [field]: event.target.value }))} placeholder={placeholder} style={{ width: "100%", boxSizing: "border-box", minHeight: "44px", padding: "10px 12px", border: "1px solid #292929", borderRadius: "10px", background: "#080808", color: "#f4ead7", outline: "none", fontFamily: "inherit", fontSize: "11px" }} />
                        </label>
                      ))}
                    </div>
                    <label style={{ display: "block", marginTop: "12px" }}>
                      <div style={{ color: "#f4ead7", fontSize: "9px", letterSpacing: ".14em", marginBottom: "7px" }}>DESCRIÇÃO</div>
                      <textarea value={adminEventForm.description} onChange={(event) => setAdminEventForm((current) => ({ ...current, description: event.target.value }))} rows={5} maxLength={5000} placeholder="Descreva o evento..." style={{ width: "100%", boxSizing: "border-box", resize: "vertical", padding: "11px 12px", border: "1px solid #292929", borderRadius: "10px", background: "#080808", color: "#f4ead7", outline: "none", fontFamily: "inherit", fontSize: "11px", lineHeight: "1.6" }} />
                    </label>
                    <label style={{ display: "block", marginTop: "12px" }}>
                      <div style={{ color: "#f4ead7", fontSize: "9px", letterSpacing: ".14em", marginBottom: "7px" }}>FOTO DO EVENTO</div>
                      <input type="file" accept="image/*" onChange={(event) => setAdminEventImageFile(event.target.files?.[0] || null)} style={{ width: "100%", boxSizing: "border-box", padding: "10px 12px", border: "1px solid #292929", borderRadius: "10px", background: "#080808", color: "#f4ead7", fontSize: "10px" }} />
                      {adminEventImageFile && <div style={{ color: "#f4ead7", fontSize: "9px", marginTop: "6px" }}>Selecionada: {adminEventImageFile.name}</div>}
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "9px", marginTop: "13px", color: "#f4ead7", fontSize: "10px", cursor: "pointer" }}><input type="checkbox" checked={adminEventForm.is_active} onChange={(event) => setAdminEventForm((current) => ({ ...current, is_active: event.target.checked }))} /> PUBLICAR EVENTO</label>
                    <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px", marginTop: "16px" }}>
                      <button type="button" onClick={resetAdminEventForm} disabled={adminEventSaving} style={{ padding: "10px 16px", borderRadius: "10px", border: "1px solid rgba(255,255,255,.10)", background: "transparent", color: "#f4ead7", fontSize: "8px", letterSpacing: ".12em", cursor: "pointer" }}>LIMPAR</button>
                      <button type="submit" disabled={adminEventSaving} style={{ padding: "10px 18px", borderRadius: "10px", border: "1px solid rgba(214,185,125,.35)", background: "rgba(214,185,125,.07)", color: "#d6b97d", fontSize: "8px", fontWeight: 600, letterSpacing: ".12em", cursor: "pointer", opacity: adminEventSaving ? .55 : 1 }}>{adminEventSaving ? "PUBLICANDO..." : "PUBLICAR EVENTO"}</button>
                    </div>
                  </form>

                  <div style={{ marginBottom: "22px" }}>
                    <div className="moon-eyebrow" style={{ marginBottom: "12px" }}>AGUARDANDO APROVAÇÃO</div>
                    {adminEventsLoading ? <MoonSkeleton rows={3} /> : pendingEvents.length === 0 ? (
                      <div style={{ padding: "22px", borderRadius: "12px", border: "1px solid rgba(255,255,255,.07)", background: "rgba(255,255,255,.015)", color: "#f4ead7", fontSize: "10px" }}>Nenhum evento aguardando aprovação.</div>
                    ) : (
                      <div style={{ display: "grid", gap: "12px" }}>
                        {pendingEvents.map((event) => {
                          const order = adminEventOrders.find((item) => item.id === event.payment_order_id || item.event_id === event.id);
                          const paid = order?.status === "approved" || ["approved", "processed", "completed"].includes(order?.provider_order_status);
                          return (
                            <article key={event.id} style={{ padding: "18px", borderRadius: "14px", border: "1px solid rgba(214,185,125,.22)", background: "linear-gradient(145deg, rgba(214,185,125,.055), rgba(10,10,10,.96))" }}>
                              <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto", gap: "18px", alignItems: "start" }}>
                                <div>
                                  {event.image_url && <img src={event.image_url} alt="" style={{ width: "180px", height: "105px", objectFit: "cover", borderRadius: "9px", display: "block", marginBottom: "12px", border: "1px solid rgba(255,255,255,.08)" }} />}
                                  <div style={{ color: "#f4ead7", fontSize: "17px" }}>{event.title}</div>
                                  <div style={{ color: "#c9b58a", fontSize: "9px", marginTop: "6px" }}>{new Date(event.starts_at).toLocaleString("pt-BR")}{event.location ? ` · ${event.location}` : ""}</div>
                                  {event.description && <div style={{ color: "#f4ead7", fontSize: "10px", lineHeight: "1.65", marginTop: "9px", whiteSpace: "pre-line" }}>{event.description}</div>}
                                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "12px" }}>
                                    <span style={{ padding: "6px 8px", borderRadius: "999px", border: "1px solid rgba(214,185,125,.22)", color: "#d6b97d", fontSize: "8px" }}>APROVAÇÃO: PENDENTE</span>
                                    <span style={{ padding: "6px 8px", borderRadius: "999px", border: `1px solid ${paid ? "rgba(155,199,165,.25)" : "rgba(211,107,95,.2)"}`, color: paid ? "#9bc7a5" : "#d36b5f", fontSize: "8px" }}>PAGAMENTO: {paid ? "APROVADO" : (order?.status || "PENDENTE").toUpperCase()}</span>
                                  </div>
                                </div>
                                <div style={{ display: "flex", flexDirection: "column", gap: "8px", minWidth: "135px" }}>
                                  <button type="button" onClick={() => approveAdminEvent(event.id)} disabled={adminEventActionLoading} title="Aprovar evento" style={{ minHeight: "40px", borderRadius: "9px", border: "1px solid rgba(155,199,165,.35)", background: "rgba(155,199,165,.08)", color: "#9bc7a5", fontSize: "8px", fontWeight: 700, letterSpacing: ".1em", cursor: adminEventActionLoading ? "default" : "pointer", opacity: adminEventActionLoading ? .45 : 1 }}>✓ APROVAR</button>
                                  <button type="button" onClick={() => rejectAdminEvent(event.id)} disabled={adminEventActionLoading} style={{ minHeight: "40px", borderRadius: "9px", border: "1px solid rgba(211,107,95,.25)", background: "transparent", color: "#d36b5f", fontSize: "8px", fontWeight: 700, letterSpacing: ".1em", cursor: adminEventActionLoading ? "default" : "pointer", opacity: adminEventActionLoading ? .5 : 1 }}>REJEITAR</button>
                                </div>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="moon-eyebrow" style={{ marginBottom: "12px" }}>TODOS OS EVENTOS</div>
                    {adminEventsLoading ? <MoonSkeleton rows={4} /> : adminEvents.length === 0 ? (
                      <div style={{ padding: "30px", textAlign: "center", border: "1px solid #242424", background: "#0b0b0b", color: "#f4ead7", fontSize: "10px" }}>NENHUM EVENTO CADASTRADO.</div>
                    ) : (
                      <div style={{ display: "grid", gap: "10px" }}>
                        {adminEvents.map((event) => {
                          const statusLabel = event.approval_status === "approved" ? "PUBLICADO" : event.approval_status === "rejected" ? "REJEITADO" : "AGUARDANDO APROVAÇÃO";
                          const statusColor = event.approval_status === "approved" ? "#9bc7a5" : event.approval_status === "rejected" ? "#d36b5f" : "#d6b97d";
                          return (
                            <article key={event.id} style={{ padding: "15px", borderRadius: "12px", border: "1px solid rgba(255,255,255,.09)", background: "rgba(255,255,255,.02)" }}>
                              <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "flex-start", flexWrap: "wrap" }}>
                                <div style={{ minWidth: 0, flex: 1 }}>
                                  {event.image_url && <img src={event.image_url} alt="" style={{ width: "150px", height: "90px", objectFit: "cover", display: "block", marginBottom: "10px", borderRadius: "8px", border: "1px solid rgba(255,255,255,.08)" }} />}
                                  <div style={{ color: "#f4ead7", fontSize: "14px" }}>{event.title}</div>
                                  <div style={{ color: "#c9b58a", fontSize: "9px", marginTop: "5px" }}>{new Date(event.starts_at).toLocaleString("pt-BR")}{event.location ? ` · ${event.location}` : ""}</div>
                                  {event.description && <div style={{ color: "#f4ead7", fontSize: "10px", lineHeight: "1.5", marginTop: "7px", whiteSpace: "pre-line" }}>{event.description}</div>}
                                  <div style={{ display: "flex", gap: "7px", flexWrap: "wrap", marginTop: "9px" }}>
                                    <span style={{ color: statusColor, fontSize: "8px", letterSpacing: ".1em" }}>{statusLabel}</span>
                                    {event.submission_type === "user" && <span style={{ color: "#f4ead7", fontSize: "8px", letterSpacing: ".1em" }}>CRIADO POR USUÁRIO</span>}
                                    {event.rejection_reason && <span style={{ color: "#f4ead7", fontSize: "8px" }}>Motivo: {event.rejection_reason}</span>}
                                  </div>
                                </div>
                                <div style={{ display: "flex", gap: "7px", flexWrap: "wrap" }}>
                                  {event.approval_status === "pending" && <>
                                    <button type="button" onClick={() => approveAdminEvent(event.id)} disabled={adminEventActionLoading} style={{ padding: "8px 11px", borderRadius: "10px", border: "1px solid rgba(155,199,165,.25)", background: "transparent", color: "#9bc7a5", fontSize: "8px", cursor: "pointer", opacity: adminEventActionLoading ? .5 : 1 }}>APROVAR</button>
                                    <button type="button" onClick={() => rejectAdminEvent(event.id)} disabled={adminEventActionLoading} style={{ padding: "8px 11px", borderRadius: "10px", border: "1px solid rgba(211,107,95,.18)", background: "transparent", color: "#d36b5f", fontSize: "8px", cursor: "pointer", opacity: adminEventActionLoading ? .5 : 1 }}>REJEITAR</button>
                                  </>}
                                  {event.approval_status === "rejected" && <button type="button" onClick={() => reopenAdminEvent(event.id)} disabled={adminEventActionLoading} style={{ padding: "8px 11px", borderRadius: "10px", border: "1px solid rgba(214,185,125,.22)", background: "transparent", color: "#d6b97d", fontSize: "8px", cursor: "pointer", opacity: adminEventActionLoading ? .5 : 1 }}>REABRIR</button>}
                                  {event.approval_status === "approved" && <button type="button" onClick={() => toggleAdminEvent(event)} disabled={adminEventActionLoading} style={{ padding: "8px 11px", borderRadius: "10px", border: "1px solid rgba(214,185,125,.22)", background: "transparent", color: "#d6b97d", fontSize: "8px", cursor: "pointer", opacity: adminEventActionLoading ? .5 : 1 }}>{event.is_active ? "DESATIVAR" : "ATIVAR"}</button>}
                                  <button type="button" onClick={() => deleteAdminEvent(event)} disabled={adminEventActionLoading} style={{ padding: "8px 11px", borderRadius: "10px", border: "1px solid rgba(211,107,95,.18)", background: "transparent", color: "#d36b5f", fontSize: "8px", cursor: "pointer", opacity: adminEventActionLoading ? .5 : 1 }}>EXCLUIR</button>
                                </div>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </>
              );
            })()}
          </section>
        </main>
      )}

      {screen === "adminAdvertisements" && isAdmin && (
        <main className="moon-page">
          <section className="moon-panel" style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", marginBottom: "24px", flexWrap: "wrap" }}>
              <div>
                <div className="moon-eyebrow">MOON</div>
                <h1>Publicidade</h1>
                <p>Gerencie os anúncios exibidos na descoberta.</p>
              </div>

              <button
                type="button"
                onClick={() => setScreen("admin")}
                style={{
                  padding: "10px 18px",
                  borderRadius: "999px",
                  border: "1px solid rgba(214, 185, 125, 0.28)",
                  background: "transparent",
                  color: "#d6b97d",
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.16em",
                  cursor: "pointer",
                }}
              >
                ← VOLTAR
              </button>
            </div>

            <div style={{ display: "flex", justifyContent: "center", marginBottom: "24px" }}>
              <button
                type="button"
                onClick={() => {
                  resetAdvertisementForm();
                  setShowAdvertisementForm(true);
                  setMessage("");
                }}
                style={{
                  padding: "12px 22px",
                  borderRadius: "999px",
                  border: "1px solid rgba(214, 185, 125, 0.35)",
                  background: "rgba(214, 185, 125, 0.07)",
                  color: "#d6b97d",
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.15em",
                  cursor: "pointer",
                }}
              >
                + CRIAR ANÚNCIO
              </button>
            </div>

            {showAdvertisementForm && (
              <form
                onSubmit={handleCreateAdvertisement}
                style={{
                  border: "1px solid #242424",
                  background: "#0b0b0b",
                  padding: "20px",
                  marginBottom: "24px",
                }}
              >
                <div className="moon-eyebrow" style={{ marginBottom: "16px" }}>
                  NOVO ANÚNCIO
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "14px" }}>
                  {[
                    ["company_name", "EMPRESA", "Nome da empresa"],
                    ["title", "TÍTULO", "Título do anúncio"],
                    ["cta_text", "BOTÃO", "SAIBA MAIS"],
                    ["destination_url", "LINK", "https://..."],
                  ].map(([field, label, placeholder]) => (
                    <label key={field}>
                      <div style={{ color: "#f4ead7", fontSize: "9px", letterSpacing: "0.14em", marginBottom: "7px" }}>
                        {label}
                      </div>
                      <input
                        value={advertisementForm[field]}
                        onChange={(event) =>
                          setAdvertisementForm((current) => ({
                            ...current,
                            [field]: event.target.value,
                          }))
                        }
                        placeholder={placeholder}
                        style={{
                          width: "100%",
                          boxSizing: "border-box",
                          minHeight: "44px",
                          padding: "10px 12px",
                          border: "1px solid #292929",
                          background: "#080808",
                          color: "#f4ead7",
                          outline: "none",
                          fontFamily: "inherit",
                          fontSize: "11px",
                        }}
                      />
                    </label>
                  ))}
                </div>

                <label style={{ display: "block", marginTop: "14px" }}>
                  <div style={{ color: "#f4ead7", fontSize: "9px", letterSpacing: "0.14em", marginBottom: "7px" }}>
                    DESCRIÇÃO
                  </div>
                  <textarea
                    value={advertisementForm.description}
                    onChange={(event) =>
                      setAdvertisementForm((current) => ({
                        ...current,
                        description: event.target.value,
                      }))
                    }
                    placeholder="Descrição curta da empresa..."
                    maxLength={300}
                    rows={3}
                    style={{
                      width: "100%",
                      boxSizing: "border-box",
                      resize: "vertical",
                      padding: "11px 12px",
                      border: "1px solid #292929",
                      background: "#080808",
                      color: "#f4ead7",
                      outline: "none",
                      fontFamily: "inherit",
                      fontSize: "11px",
                      lineHeight: "1.6",
                    }}
                  />
                </label>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "14px", marginTop: "14px" }}>
                  <label>
                    <div style={{ color: "#f4ead7", fontSize: "9px", letterSpacing: "0.14em", marginBottom: "7px" }}>
                      IMAGEM
                    </div>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(event) => setAdvertisementImageFile(event.target.files?.[0] || null)}
                      style={{
                        width: "100%",
                        boxSizing: "border-box",
                        minHeight: "44px",
                        padding: "9px",
                        border: "1px solid #292929",
                        background: "#080808",
                        color: "#f4ead7",
                        fontFamily: "inherit",
                        fontSize: "10px",
                      }}
                    />
                  </label>

                  <label>
                    <div style={{ color: "#f4ead7", fontSize: "9px", letterSpacing: "0.14em", marginBottom: "7px" }}>
                      INÍCIO
                    </div>
                    <input
                      type="datetime-local"
                      value={advertisementForm.starts_at}
                      onChange={(event) =>
                        setAdvertisementForm((current) => ({ ...current, starts_at: event.target.value }))
                      }
                      style={{
                        width: "100%",
                        boxSizing: "border-box",
                        minHeight: "44px",
                        padding: "10px",
                        border: "1px solid #292929",
                        background: "#080808",
                        color: "#f4ead7",
                        fontFamily: "inherit",
                        fontSize: "10px",
                      }}
                    />
                  </label>

                  <label>
                    <div style={{ color: "#f4ead7", fontSize: "9px", letterSpacing: "0.14em", marginBottom: "7px" }}>
                      TÉRMINO
                    </div>
                    <input
                      type="datetime-local"
                      value={advertisementForm.ends_at}
                      onChange={(event) =>
                        setAdvertisementForm((current) => ({ ...current, ends_at: event.target.value }))
                      }
                      style={{
                        width: "100%",
                        boxSizing: "border-box",
                        minHeight: "44px",
                        padding: "10px",
                        border: "1px solid #292929",
                        background: "#080808",
                        color: "#f4ead7",
                        fontFamily: "inherit",
                        fontSize: "10px",
                      }}
                    />
                  </label>

                  <label>
                    <div style={{ color: "#f4ead7", fontSize: "9px", letterSpacing: "0.14em", marginBottom: "7px" }}>
                      FREQUÊNCIA
                    </div>
                    <input
                      type="number"
                      min="1"
                      value={advertisementForm.display_frequency}
                      onChange={(event) =>
                        setAdvertisementForm((current) => ({ ...current, display_frequency: event.target.value }))
                      }
                      style={{
                        width: "100%",
                        boxSizing: "border-box",
                        minHeight: "44px",
                        padding: "10px",
                        border: "1px solid #292929",
                        background: "#080808",
                        color: "#f4ead7",
                        fontFamily: "inherit",
                        fontSize: "10px",
                      }}
                    />
                  </label>
                </div>

                <label style={{ display: "flex", alignItems: "center", gap: "9px", marginTop: "15px", color: "#f4ead7", fontSize: "10px", cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    checked={advertisementForm.is_active}
                    onChange={(event) =>
                      setAdvertisementForm((current) => ({ ...current, is_active: event.target.checked }))
                    }
                  />
                  ATIVAR PUBLICIDADE IMEDIATAMENTE
                </label>

                <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px", marginTop: "18px" }}>
                  <button
                    type="button"
                    onClick={() => {
                      resetAdvertisementForm();
                      setShowAdvertisementForm(false);
                    }}
                    disabled={advertisementSaving}
                    style={{
                      padding: "10px 16px",
                      borderRadius: "999px",
                      border: "1px solid rgba(255,255,255,.10)",
                      background: "transparent",
                      color: "#f4ead7",
                      fontSize: "8px",
                      letterSpacing: ".12em",
                      cursor: "pointer",
                    }}
                  >
                    CANCELAR
                  </button>

                  <button
                    type="submit"
                    disabled={advertisementSaving}
                    style={{
                      padding: "10px 18px",
                      borderRadius: "999px",
                      border: "1px solid rgba(214,185,125,.35)",
                      background: "rgba(214,185,125,.07)",
                      color: "#d6b97d",
                      fontSize: "8px",
                      fontWeight: 600,
                      letterSpacing: ".12em",
                      cursor: "pointer",
                      opacity: advertisementSaving ? .55 : 1,
                    }}
                  >
                    {advertisementSaving ? "SALVANDO..." : "CRIAR ANÚNCIO"}
                  </button>
                </div>
              </form>
            )}

            {advertisementsLoading ? (
              <p>Carregando publicidades...</p>
            ) : advertisements.length === 0 ? (
              <div style={{ border: "1px solid #242424", background: "#0b0b0b", padding: "30px", textAlign: "center", color: "#f4ead7", fontSize: "10px", letterSpacing: ".12em" }}>
                NENHUMA PUBLICIDADE CADASTRADA.
              </div>
            ) : (
              <div style={{ display: "grid", gap: "12px" }}>
                {advertisements.map((advertisement) => {
                  const now = Date.now();
                  const starts = new Date(advertisement.starts_at).getTime();
                  const ends = advertisement.ends_at ? new Date(advertisement.ends_at).getTime() : null;
                  const statusLabel =
                    ends !== null && ends < now
                      ? "EXPIRADO"
                      : starts > now
                        ? "AGENDADO"
                        : advertisement.is_active
                          ? "ATIVO"
                          : "INATIVO";

                  return (
                    <div
                      key={advertisement.id}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "92px minmax(0, 1fr) auto",
                        gap: "15px",
                        alignItems: "center",
                        padding: "13px",
                        border: "1px solid rgba(255,255,255,.08)",
                        background: "rgba(255,255,255,.02)",
                      }}
                    >
                      <div style={{ width: "92px", height: "92px", overflow: "hidden", background: "#0b0b0b" }}>
                        {advertisement.image_url && (
                          <img
                            src={advertisement.image_url}
                            alt={advertisement.company_name}
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                          />
                        )}
                      </div>

                      <div style={{ minWidth: 0 }}>
                        <div style={{ color: "#d6b97d", fontSize: "8px", letterSpacing: ".13em", marginBottom: "5px" }}>
                          {statusLabel}
                        </div>
                        <div style={{ color: "#f4ead7", fontSize: "14px", marginBottom: "4px" }}>
                          {advertisement.company_name}
                        </div>
                        <div style={{ color: "#f4ead7", fontSize: "11px", marginBottom: "6px" }}>
                          {advertisement.title}
                        </div>
                        <div style={{ color: "#f4ead7", fontSize: "9px" }}>
                          1 anúncio a cada {advertisement.display_frequency} perfis
                        </div>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
                        <button
                          type="button"
                          onClick={() => handleToggleAdvertisement(advertisement)}
                          style={{
                            minWidth: "105px",
                            padding: "8px 10px",
                            borderRadius: "999px",
                            border: "1px solid rgba(214,185,125,.20)",
                            background: "transparent",
                            color: "#d6b97d",
                            fontSize: "7px",
                            letterSpacing: ".10em",
                            cursor: "pointer",
                          }}
                        >
                          {advertisement.is_active ? "PAUSAR" : "ATIVAR"}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteAdvertisement(advertisement)}
                          style={{
                            minWidth: "105px",
                            padding: "8px 10px",
                            borderRadius: "999px",
                            border: "1px solid rgba(211,107,95,.18)",
                            background: "transparent",
                            color: "#d36b5f",
                            fontSize: "7px",
                            letterSpacing: ".10em",
                            cursor: "pointer",
                          }}
                        >
                          EXCLUIR
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </main>
      )}

      {screen === "adminSupport" && isAdmin && (
        <main className="moon-page">
          <section className="moon-panel" style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", marginBottom: "24px", flexWrap: "wrap" }}>
              <div>
                <div className="moon-eyebrow">MOON</div>
                <h1>Suporte</h1>
                <p>Atenda as solicitações enviadas pelos usuários.</p>
              </div>

              <button
                type="button"
                onClick={() => setScreen("admin")}
                style={{
                  padding: "10px 18px",
                  borderRadius: "999px",
                  border: "1px solid rgba(214, 185, 125, 0.28)",
                  background: "transparent",
                  color: "#d6b97d",
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.16em",
                  cursor: "pointer",
                }}
              >
                ← VOLTAR
              </button>
            </div>

            {adminSupportLoading ? (
              <p>Carregando chamados...</p>
            ) : adminSupportTickets.length === 0 ? (
              <div style={{
                border: "1px solid rgba(255,255,255,.10)",
                borderRadius: "14px",
                padding: "36px 22px",
                textAlign: "center",
                background: "rgba(255,255,255,.025)",
              }}>
                <div style={{ fontSize: "24px", marginBottom: "12px" }}>✓</div>
                <div style={{ color: "#f4ead7", fontSize: "13px", letterSpacing: ".12em" }}>
                  NENHUM CHAMADO
                </div>
                <p style={{ color: "#f4ead7", fontSize: "11px", lineHeight: "1.7", margin: "10px 0 0" }}>
                  Não existem solicitações de suporte no momento.
                </p>
              </div>
            ) : (
              <div style={{ display: "grid", gap: "12px" }}>
                {adminSupportTickets.map((ticket) => {
                  const statusLabel = ticket.status === "open"
                    ? "ABERTO"
                    : ticket.status === "in_progress"
                      ? "EM ANÁLISE"
                      : ticket.status === "answered"
                        ? "RESPONDIDO"
                        : "RESOLVIDO";

                  const categoryLabel = {
                    account: "CONTA",
                    app: "APLICATIVO",
                    security: "SEGURANÇA",
                    report: "DENÚNCIA",
                    privacy: "PRIVACIDADE",
                    question: "DÚVIDA",
                    other: "OUTRO",
                  }[ticket.category] || "OUTRO";

                  const isSelected = adminSupportSelected?.id === ticket.id;

                  return (
                    <article
                      key={ticket.id}
                      style={{
                        border: isSelected ? "1px solid rgba(214, 185, 125, .38)" : "1px solid rgba(255,255,255,.10)",
                        borderRadius: "14px",
                        padding: "18px",
                        background: "rgba(255,255,255,.025)",
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setAdminSupportSelected(isSelected ? null : ticket);
                          setAdminSupportResponse(ticket.admin_response || "");
                          setMessage("");
                        }}
                        style={{
                          width: "100%",
                          border: "none",
                          background: "transparent",
                          color: "inherit",
                          padding: 0,
                          textAlign: "left",
                          cursor: "pointer",
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "flex-start", flexWrap: "wrap" }}>
                          <div>
                            <div style={{ color: "#d6b97d", fontSize: "9px", letterSpacing: ".16em", marginBottom: "7px" }}>
                              CHAMADO #{String(ticket.id).slice(0, 8).toUpperCase()}
                            </div>
                            <div style={{ color: "#f4ead7", fontSize: "13px", fontWeight: 600 }}>
                              {ticket.subject}
                            </div>
                            <div style={{ color: "#f4ead7", fontSize: "10px", marginTop: "7px" }}>
                              {ticket.user?.name || "Usuário"} · {categoryLabel} · {ticket.created_at ? new Date(ticket.created_at).toLocaleString("pt-BR") : ""}
                            </div>
                          </div>

                          <span style={{
                            padding: "6px 10px",
                            borderRadius: "999px",
                            border: "1px solid rgba(214, 185, 125, .25)",
                            color: "#d6b97d",
                            fontSize: "9px",
                            letterSpacing: ".12em",
                            whiteSpace: "nowrap",
                          }}>
                            {statusLabel}
                          </span>
                        </div>
                      </button>

                      {isSelected && (
                        <div style={{ marginTop: "18px", paddingTop: "18px", borderTop: "1px solid rgba(255,255,255,.08)" }}>
                          <div style={{ color: "#f4ead7", fontSize: "9px", letterSpacing: ".14em", marginBottom: "7px" }}>
                            DESCRIÇÃO
                          </div>
                          <div style={{
                            color: "#d8d2c7",
                            fontSize: "11px",
                            lineHeight: "1.7",
                            whiteSpace: "pre-wrap",
                            padding: "14px",
                            border: "1px solid #242424",
                            background: "#090909",
                          }}>
                            {ticket.description}
                          </div>

                          <div style={{ color: "#f4ead7", fontSize: "9px", letterSpacing: ".14em", margin: "16px 0 7px" }}>
                            RESPOSTA AO USUÁRIO
                          </div>
                          <textarea
                            value={adminSupportResponse}
                            onChange={(event) => setAdminSupportResponse(event.target.value)}
                            maxLength={3000}
                            rows={6}
                            placeholder="Escreva a resposta para o usuário..."
                            style={{
                              width: "100%",
                              boxSizing: "border-box",
                              resize: "vertical",
                              padding: "12px",
                              border: "1px solid #292929",
                              background: "#080808",
                              color: "#f4ead7",
                              outline: "none",
                              fontFamily: "inherit",
                              fontSize: "11px",
                              lineHeight: "1.6",
                            }}
                          />

                          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "12px" }}>
                            <button
                              type="button"
                              disabled={adminSupportActionLoading}
                              onClick={() => handleAdminSupportUpdate(ticket.id, "in_progress")}
                              style={{
                                padding: "10px 15px",
                                borderRadius: "999px",
                                border: "1px solid rgba(214,185,125,.25)",
                                background: "rgba(214,185,125,.05)",
                                color: "#d6b97d",
                                fontSize: "9px",
                                letterSpacing: ".12em",
                                cursor: "pointer",
                              }}
                            >
                              EM ANÁLISE
                            </button>

                            <button
                              type="button"
                              disabled={adminSupportActionLoading}
                              onClick={() => handleAdminSupportUpdate(ticket.id, "answered")}
                              style={{
                                padding: "10px 15px",
                                borderRadius: "999px",
                                border: "1px solid rgba(214,185,125,.35)",
                                background: "rgba(214,185,125,.08)",
                                color: "#d6b97d",
                                fontSize: "9px",
                                fontWeight: 600,
                                letterSpacing: ".12em",
                                cursor: "pointer",
                              }}
                            >
                              {adminSupportActionLoading ? "SALVANDO..." : "RESPONDER"}
                            </button>

                            <button
                              type="button"
                              disabled={adminSupportActionLoading}
                              onClick={() => handleAdminSupportUpdate(ticket.id, "resolved")}
                              style={{
                                padding: "10px 15px",
                                borderRadius: "999px",
                                border: "1px solid rgba(120,180,130,.25)",
                                background: "rgba(120,180,130,.05)",
                                color: "#9bc79f",
                                fontSize: "9px",
                                letterSpacing: ".12em",
                                cursor: "pointer",
                              }}
                            >
                              RESOLVER
                            </button>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "center", marginTop: "22px" }}>
              <button
                type="button"
                onClick={loadAdminSupportTickets}
                style={{
                  padding: "11px 20px",
                  borderRadius: "999px",
                  border: "1px solid rgba(214, 185, 125, 0.32)",
                  background: "rgba(214, 185, 125, 0.06)",
                  color: "#d6b97d",
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.15em",
                  cursor: "pointer",
                }}
              >
                ↻ ATUALIZAR CHAMADOS
              </button>
            </div>
          </section>
        </main>
      )}

      {screen === "adminRatings" && isAdmin && (
        <main className="moon-page">
          <section className="moon-panel" style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", marginBottom: "24px", flexWrap: "wrap" }}>
              <div><div className="moon-eyebrow">MOON • ADMINISTRAÇÃO</div><h1>Avaliações dos usuários</h1><p>Todas as notas e sugestões enviadas pelos usuários, visíveis somente à administração.</p></div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <button type="button" onClick={loadAdminRatings} style={{ padding: "10px 16px", borderRadius: "999px", border: "1px solid rgba(214,185,125,.32)", background: "rgba(214,185,125,.07)", color: "#d6b97d", fontSize: "10px", fontWeight: 700, cursor: "pointer" }}>↻ ATUALIZAR</button>
                <button type="button" onClick={() => setScreen("admin")} style={{ padding: "10px 18px", borderRadius: "999px", border: "1px solid rgba(214,185,125,.28)", background: "transparent", color: "#d6b97d", fontSize: "10px", fontWeight: 600, cursor: "pointer" }}>← VOLTAR</button>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "12px", marginBottom: "20px" }}>
              <div style={{ padding: "16px", border: "1px solid rgba(214,185,125,.22)", borderRadius: "14px" }}><div style={{ color: "#f4ead7", fontSize: "10px", letterSpacing: ".12em" }}>TOTAL DE AVALIAÇÕES</div><strong style={{ display: "block", marginTop: "8px", fontSize: "28px" }}>{adminRatings.length}</strong></div>
              <div style={{ padding: "16px", border: "1px solid rgba(214,185,125,.22)", borderRadius: "14px" }}><div style={{ color: "#f4ead7", fontSize: "10px", letterSpacing: ".12em" }}>MÉDIA DAS NOTAS</div><strong style={{ display: "block", marginTop: "8px", fontSize: "28px" }}>{adminRatings.length ? (adminRatings.reduce((sum, item) => sum + Number(item.rating || 0), 0) / adminRatings.length).toFixed(1) : "—"} ★</strong></div>
            </div>
            {adminRatingsLoading ? <p>Carregando avaliações...</p> : adminRatings.length === 0 ? <div style={{ padding: "30px", textAlign: "center", border: "1px solid rgba(255,255,255,.1)", borderRadius: "14px", color: "#f4ead7" }}>Nenhuma avaliação recebida ainda.</div> : (
              <div style={{ display: "grid", gap: "12px" }}>
                {adminRatings.map((item) => (
                  <article key={item.id} style={{ padding: "18px", borderRadius: "14px", border: "1px solid rgba(214,185,125,.18)", background: "rgba(255,255,255,.025)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", flexWrap: "wrap" }}>
                      <div><div style={{ color: "#f5bd52", fontSize: "23px", letterSpacing: "3px" }}>{"★".repeat(Number(item.rating || 0))}<span style={{ color: "#4e4a42" }}>{"★".repeat(5 - Number(item.rating || 0))}</span></div><div style={{ marginTop: "7px", color: "#f4ead7", fontSize: "11px" }}>Usuário: {item.user_id}</div></div>
                      <time style={{ color: "#f4ead7", fontSize: "11px" }}>{item.created_at ? new Date(item.created_at).toLocaleString("pt-BR") : "Data indisponível"}</time>
                    </div>
                    {item.feedback ? <div style={{ marginTop: "14px", padding: "13px", borderRadius: "10px", background: "rgba(214,185,125,.06)", color: "#e9e0d0", whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}><strong style={{ display: "block", marginBottom: "6px", fontSize: "11px" }}>SUGESTÃO DE MELHORIA</strong>{item.feedback}</div> : <p style={{ margin: "12px 0 0", color: "#777168", fontSize: "12px" }}>Nenhum comentário enviado.</p>}
                  </article>
                ))}
              </div>
            )}
          </section>
        </main>
      )}

      {screen === "adminReports" && isAdmin && (
        <main className="moon-page">
          <section className="moon-panel" style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", marginBottom: "24px", flexWrap: "wrap" }}>
              <div>
                <div className="moon-eyebrow">MOON</div>
                <h1>Denúncias</h1>
                <p>Analise os relatos enviados pelos usuários e acompanhe a moderação.</p>
              </div>

              <button
                type="button"
                onClick={() => setScreen("admin")}
                style={{
                  padding: "10px 18px",
                  borderRadius: "999px",
                  border: "1px solid rgba(214, 185, 125, 0.28)",
                  background: "transparent",
                  color: "#d6b97d",
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.16em",
                  cursor: "pointer",
                }}
              >
                ← VOLTAR
              </button>
            </div>

            {!adminReportsLoading && adminReports.length > 0 && (() => {
              const uniqueReportedUsers = new Map();

              adminReports.forEach((report) => {
                if (report.reported_user_id && !uniqueReportedUsers.has(report.reported_user_id)) {
                  uniqueReportedUsers.set(report.reported_user_id, report);
                }
              });

              const riskProfiles = [...uniqueReportedUsers.values()];
              const critical = riskProfiles.filter((report) => report.pendingReportCount >= 10).length;
              const high = riskProfiles.filter((report) => report.pendingReportCount >= 6 && report.pendingReportCount < 10).length;
              const attention = riskProfiles.filter((report) => report.pendingReportCount >= 3 && report.pendingReportCount < 6).length;

              return (
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
                  gap: "10px",
                  marginBottom: "18px",
                }}>
                  {[
                    ["CRÍTICOS", critical, "#d36b5f"],
                    ["ALTA ATENÇÃO", high, "#c99a55"],
                    ["ATENÇÃO", attention, "#d6b97d"],
                    ["DENÚNCIAS PENDENTES", adminReports.filter((report) => report.status === "pending").length, "#f4ead7"],
                  ].map(([label, value, accent]) => (
                    <div
                      key={label}
                      style={{
                        border: "1px solid rgba(255,255,255,.08)",
                        borderRadius: "12px",
                        padding: "15px",
                        background: "rgba(255,255,255,.025)",
                      }}
                    >
                      <div style={{ color: "#f4ead7", fontSize: "8px", letterSpacing: ".14em", marginBottom: "8px" }}>
                        {label}
                      </div>
                      <div style={{ color: accent, fontSize: "23px", fontWeight: 600 }}>
                        {value}
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}

            {adminReportsLoading ? (
              <p>Carregando denúncias...</p>
            ) : adminReports.length === 0 ? (
              <div style={{
                border: "1px solid rgba(255,255,255,.10)",
                borderRadius: "14px",
                padding: "36px 22px",
                textAlign: "center",
                background: "rgba(255,255,255,.025)",
              }}>
                <div style={{ fontSize: "24px", marginBottom: "12px" }}>✓</div>
                <div style={{ color: "#f4ead7", fontSize: "13px", letterSpacing: ".12em" }}>
                  NENHUMA DENÚNCIA
                </div>
                <p style={{ color: "#f4ead7", fontSize: "11px", lineHeight: "1.7", margin: "10px 0 0" }}>
                  Não existem denúncias registradas no momento.
                </p>
              </div>
            ) : (
              <div style={{ display: "grid", gap: "14px" }}>
                {adminReports.map((report) => (
                  <article
                    key={report.id}
                    style={{
                      border: report.status === "pending"
                        ? "1px solid rgba(214, 185, 125, .28)"
                        : "1px solid rgba(255,255,255,.10)",
                      borderRadius: "14px",
                      padding: "20px",
                      background: "rgba(255,255,255,.025)",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "14px", alignItems: "flex-start", flexWrap: "wrap", marginBottom: "18px" }}>
                      <div>
                        <div style={{ color: "#d6b97d", fontSize: "9px", letterSpacing: ".16em", marginBottom: "7px" }}>
                          DENÚNCIA #{String(report.id).slice(0, 8).toUpperCase()}
                        </div>
                        <div style={{ color: "#f4ead7", fontSize: "10px" }}>
                          {report.created_at ? new Date(report.created_at).toLocaleString("pt-BR") : ""}
                        </div>
                      </div>

                      <span style={{
                        padding: "6px 10px",
                        borderRadius: "999px",
                        border: "1px solid rgba(214, 185, 125, .25)",
                        color: "#d6b97d",
                        fontSize: "9px",
                        letterSpacing: ".12em",
                      }}>
                        {report.status === "pending" ? "PENDENTE" : report.status === "action_taken" ? "AÇÃO TOMADA" : report.status === "dismissed" ? "ARQUIVADA" : "REVISADA"}
                      </span>
                    </div>

                    {(() => {
                      const count = report.pendingReportCount || 0;
                      const risk = count >= 10
                        ? { label: "CRÍTICO", description: "Perfil suspenso automaticamente", border: "rgba(211,107,95,.45)", color: "#d36b5f" }
                        : count >= 6
                          ? { label: "ALTA ATENÇÃO", description: "Requer análise prioritária", border: "rgba(201,154,85,.40)", color: "#c99a55" }
                          : count >= 3
                            ? { label: "ATENÇÃO", description: "Acompanhar perfil", border: "rgba(214,185,125,.30)", color: "#d6b97d" }
                            : { label: "NORMAL", description: "Sem alerta por volume", border: "rgba(255,255,255,.10)", color: "#f4ead7" };

                      return (
                        <div style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "12px",
                          flexWrap: "wrap",
                          padding: "12px 14px",
                          marginBottom: "16px",
                          border: `1px solid ${risk.border}`,
                          borderRadius: "10px",
                          background: "rgba(255,255,255,.018)",
                        }}>
                          <div>
                            <div style={{ color: risk.color, fontSize: "9px", fontWeight: 600, letterSpacing: ".14em" }}>
                              {risk.label}
                            </div>
                            <div style={{ color: "#f4ead7", fontSize: "10px", marginTop: "4px" }}>
                              {risk.description}
                            </div>
                          </div>

                          <div style={{ textAlign: "right" }}>
                            <div style={{ color: "#f4ead7", fontSize: "17px", fontWeight: 600 }}>
                              {count}
                            </div>
                            <div style={{ color: "#f4ead7", fontSize: "8px", letterSpacing: ".10em" }}>
                              DENÚNCIAS PENDENTES
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "12px", marginBottom: "16px" }}>
                      <div style={{ border: "1px solid rgba(255,255,255,.08)", borderRadius: "10px", padding: "14px" }}>
                        <div style={{ color: "#f4ead7", fontSize: "9px", letterSpacing: ".13em", marginBottom: "7px" }}>QUEM DENUNCIOU</div>
                        <div style={{ color: "#f4ead7", fontSize: "13px" }}>{report.reporter?.name || "Usuário não encontrado"}</div>
                        {report.reporter?.birth_date && <div style={{ color: "#f4ead7", fontSize: "10px", marginTop: "4px" }}>{calculateAge(report.reporter.birth_date)} anos</div>}
                      </div>

                      <div style={{ border: "1px solid rgba(255,255,255,.08)", borderRadius: "10px", padding: "14px" }}>
                        <div style={{ color: "#f4ead7", fontSize: "9px", letterSpacing: ".13em", marginBottom: "7px" }}>DENUNCIADO</div>
                        <div style={{ color: "#f4ead7", fontSize: "13px" }}>{report.reported?.name || "Usuário não encontrado"}</div>
                        {report.reported?.birth_date && <div style={{ color: "#f4ead7", fontSize: "10px", marginTop: "4px" }}>{calculateAge(report.reported.birth_date)} anos</div>}
                      </div>
                    </div>

                    <div style={{ marginBottom: "12px" }}>
                      <div style={{ color: "#f4ead7", fontSize: "9px", letterSpacing: ".13em", marginBottom: "7px" }}>MOTIVO</div>
                      <div style={{ color: "#f4ead7", fontSize: "13px" }}>{report.reason || "Não informado"}</div>
                    </div>

                    <div>
                      <div style={{ color: "#f4ead7", fontSize: "9px", letterSpacing: ".13em", marginBottom: "7px" }}>RELATO</div>
                      <div style={{ color: "#f4ead7", fontSize: "12px", lineHeight: "1.7" }}>
                        {report.description || "Nenhum relato adicional foi informado."}
                      </div>
                    </div>

                    {report.admin_action && (
                      <div style={{ marginTop: "16px", paddingTop: "14px", borderTop: "1px solid rgba(255,255,255,.08)" }}>
                        <div style={{ color: "#f4ead7", fontSize: "9px", letterSpacing: ".13em", marginBottom: "7px" }}>AÇÃO ADMINISTRATIVA</div>
                        <div style={{ color: "#d6b97d", fontSize: "12px" }}>{{
                          keep: "MANTER PERFIL",
                          warn: "ADVERTÊNCIA",
                          suspend: "SUSPENSO",
                          ban: "BANIDO",
                        }[report.admin_action] || report.admin_action}</div>
                        {report.admin_note && <div style={{ color: "#f4ead7", fontSize: "11px", marginTop: "5px" }}>{report.admin_note}</div>}
                      </div>
                    )}

                    {report.status === "pending" && (
                      <div style={{
                        marginTop: "18px",
                        paddingTop: "16px",
                        borderTop: "1px solid rgba(255,255,255,.08)",
                      }}>
                        <div style={{
                          color: "#f4ead7",
                          fontSize: "9px",
                          letterSpacing: ".13em",
                          marginBottom: "10px",
                        }}>
                          AÇÃO ADMINISTRATIVA
                        </div>

                        <div style={{
                          display: "grid",
                          gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
                          gap: "8px",
                        }}>
                          {[
                            ["keep", "MANTER", "#d6b97d"],
                            ["warn", "ADVERTIR", "#d6b97d"],
                            ["suspend", "SUSPENDER", "#c99a55"],
                            ["ban", "BANIR", "#d36b5f"],
                          ].map(([value, label, accent]) => (
                            <button
                              key={value}
                              type="button"
                              onClick={() => {
                                setAdminActionReportId(report.id);
                                setAdminAction(value);
                                setAdminActionNote("");
                              }}
                              disabled={adminActionLoading}
                              style={{
                                minHeight: "40px",
                                borderRadius: "8px",
                                border: `1px solid ${adminAction === value && adminActionReportId === report.id ? accent : "rgba(255,255,255,.10)"}`,
                                background: adminAction === value && adminActionReportId === report.id ? "rgba(214,185,125,.08)" : "rgba(255,255,255,.02)",
                                color: accent,
                                fontSize: "8px",
                                fontWeight: 600,
                                letterSpacing: ".10em",
                                cursor: adminActionLoading ? "default" : "pointer",
                                opacity: adminActionLoading ? .55 : 1,
                              }}
                            >
                              {label}
                            </button>
                          ))}
                        </div>

                        {adminActionReportId === report.id && (
                          <div style={{ marginTop: "12px" }}>
                            <textarea
                              value={adminActionNote}
                              onChange={(event) => setAdminActionNote(event.target.value)}
                              placeholder="Observação administrativa (opcional)..."
                              maxLength={500}
                              rows={3}
                              style={{
                                width: "100%",
                                boxSizing: "border-box",
                                resize: "vertical",
                                minHeight: "76px",
                                padding: "11px",
                                border: "1px solid #292929",
                                background: "#080808",
                                color: "#f4ead7",
                                outline: "none",
                                fontFamily: "inherit",
                                fontSize: "11px",
                                lineHeight: "1.6",
                              }}
                            />

                            <div style={{
                              display: "flex",
                              justifyContent: "flex-end",
                              gap: "8px",
                              marginTop: "8px",
                            }}>
                              <button
                                type="button"
                                onClick={() => {
                                  setAdminActionReportId(null);
                                  setAdminAction("");
                                  setAdminActionNote("");
                                }}
                                disabled={adminActionLoading}
                                style={{
                                  padding: "9px 14px",
                                  borderRadius: "999px",
                                  border: "1px solid rgba(255,255,255,.10)",
                                  background: "transparent",
                                  color: "#f4ead7",
                                  fontSize: "8px",
                                  letterSpacing: ".12em",
                                  cursor: adminActionLoading ? "default" : "pointer",
                                }}
                              >
                                CANCELAR
                              </button>

                              <button
                                type="button"
                                onClick={() => handleAdminReview(report)}
                                disabled={adminActionLoading}
                                style={{
                                  padding: "9px 16px",
                                  borderRadius: "999px",
                                  border: "1px solid rgba(214,185,125,.35)",
                                  background: "rgba(214,185,125,.07)",
                                  color: "#d6b97d",
                                  fontSize: "8px",
                                  fontWeight: 600,
                                  letterSpacing: ".12em",
                                  cursor: adminActionLoading ? "default" : "pointer",
                                  opacity: adminActionLoading ? .55 : 1,
                                }}
                              >
                                {adminActionLoading ? "SALVANDO..." : "CONFIRMAR AÇÃO"}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "center", marginTop: "24px" }}>
              <button
                type="button"
                onClick={loadAdminReports}
                disabled={adminReportsLoading}
                style={{
                  padding: "11px 20px",
                  borderRadius: "999px",
                  border: "1px solid rgba(214, 185, 125, 0.32)",
                  background: "rgba(214, 185, 125, 0.06)",
                  color: "#d6b97d",
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.15em",
                  cursor: adminReportsLoading ? "default" : "pointer",
                  opacity: adminReportsLoading ? 0.55 : 1,
                }}
              >
                ↻ ATUALIZAR DENÚNCIAS
              </button>
            </div>
          </section>
        </main>
      )}

      {screen === "myBoosts" && (
        <section
          style={{
            width: "100%",
            maxWidth: "700px",
            minHeight: "100vh",
            padding: "30px 20px 50px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", marginBottom: "24px" }}>
            <div>
              <div className="moon-eyebrow">MOON</div>
              <h1 style={{ margin: "6px 0 4px" }}>Meus Boosts</h1>
              <p style={{ margin: 0, color: "#8f8b84", fontSize: "12px" }}>Ative quando quiser. O tempo só começa depois da ativação.</p>
            </div>
            <button type="button" onClick={() => setScreen("profile")} style={{ padding: "10px 18px", borderRadius: "999px", border: "1px solid rgba(214,185,125,.28)", background: "transparent", color: "#d6b97d", fontSize: "10px", fontWeight: 600, letterSpacing: ".16em", cursor: "pointer" }}>← VOLTAR</button>
          </div>

          {userActiveBoost && (
            <div style={{ marginBottom: "18px", padding: "22px", borderRadius: "16px", border: "1px solid rgba(214,185,125,.45)", background: "rgba(214,185,125,.07)", textAlign: "center" }}>
              <div style={{ color: "#d6b97d", fontSize: "9px", letterSpacing: ".16em", marginBottom: "10px" }}>BOOST ATIVO</div>
              <div style={{ color: "#f4ead7", fontSize: "34px", letterSpacing: "3px", fontVariantNumeric: "tabular-nums" }}>{formatBoostCountdown(boostSecondsLeft)}</div>
              <div style={{ marginTop: "8px", color: "#f4ead7", fontSize: "11px" }}>Seu perfil está sendo impulsionado na descoberta.</div>
            </div>
          )}

          {message && <p style={{ color: "#c9b58a", fontSize: "11px", textAlign: "center", lineHeight: 1.6 }}>{message}</p>}

          {userBoostsLoading ? (
            <MoonSkeleton rows={3} />
          ) : userBoosts.length === 0 ? (
            <div style={{ padding: "30px 20px", borderRadius: "14px", border: "1px solid rgba(255,255,255,.08)", background: "rgba(255,255,255,.02)", textAlign: "center", color: "#f4ead7", fontSize: "12px", lineHeight: 1.7 }}>
              Você ainda não recebeu nenhum Boost.
            </div>
          ) : (
            <div style={{ display: "grid", gap: "10px" }}>
              {userBoosts.map((boost) => {
                const isAvailable = boost.status === "available";
                const isActive = boost.status === "active" && boost.active && boost.expires_at && new Date(boost.expires_at).getTime() > Date.now();
                const isUsed = boost.status === "used";
                const isCancelled = boost.status === "cancelled";

                return (
                  <article key={boost.id} style={{ padding: "18px", borderRadius: "14px", border: isAvailable ? "1px solid rgba(214,185,125,.30)" : "1px solid rgba(255,255,255,.08)", background: isAvailable ? "rgba(214,185,125,.045)" : "rgba(255,255,255,.02)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
                      <div>
                        <div style={{ color: isAvailable || isActive ? "#d6b97d" : "#77736b", fontSize: "9px", letterSpacing: ".15em", marginBottom: "7px" }}>
                          {isAvailable ? "DISPONÍVEL" : isActive ? "ATIVO" : isUsed ? "UTILIZADO" : isCancelled ? "CANCELADO" : "ENCERRADO"}
                        </div>
                        <strong style={{ color: "#f4ead7", fontSize: "16px" }}>🚀 Boost de {boost.duration_hours}h</strong>
                        {isActive && boost.expires_at && <div style={{ color: "#f4ead7", fontSize: "9px", marginTop: "6px" }}>Termina em {new Date(boost.expires_at).toLocaleString("pt-BR")}</div>}
                      </div>

                      {isAvailable && (
                        <button
                          type="button"
                          onClick={() => activateUserBoost(boost.id)}
                          disabled={Boolean(boostActivatingId) || Boolean(userActiveBoost)}
                          style={{ padding: "11px 18px", borderRadius: "999px", border: "1px solid rgba(214,185,125,.42)", background: "rgba(214,185,125,.10)", color: "#d6b97d", fontSize: "9px", fontWeight: 700, letterSpacing: ".13em", cursor: boostActivatingId || userActiveBoost ? "default" : "pointer", opacity: boostActivatingId || userActiveBoost ? .5 : 1 }}
                        >
                          {boostActivatingId === boost.id ? "ATIVANDO..." : "ATIVAR BOOST"}
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {screen === "settings" && (
        <section
          style={{
            width: "100%",
            maxWidth: "700px",
            minHeight: "100vh",
            padding: "30px 20px 50px",
          }}
        >

          <div style={{ display: "flex", justifyContent: "center", marginTop: "28px" }}>
            <button
              className="back-button"
              type="button"
              onClick={() => { setScreen("profile"); setMessage(""); }}
            >
              VOLTAR
            </button>
          </div>

          <div style={{ textAlign: "center", marginBottom: "38px" }}>
            <div className="moon-logo">MOON</div>
            <p className="moon-tagline">FIND YOUR NIGHT.</p>
          </div>

          <h1 style={{ color: "#f4ead7", textAlign: "center", fontSize: "24px", fontWeight: "400", letterSpacing: "2px", margin: "0 0 8px" }}>
            Configurações
          </h1>
          <p className="form-subtitle" style={{ textAlign: "center", marginBottom: "32px" }}>
            Controle sua experiência na MOON.
          </p>

          <div style={{ border: "1px solid #242424", borderRadius: "14px", overflow: "hidden", background: "#0b0b0b" }}>
            {isAdmin && currentUserId === "41dab763-1cdc-46a7-9efb-023d31c5b5d8" && (
              <>
                      <button
                        type="button"
                        onClick={openAdminPanel}
                        style={{
                          width: "100%",
                          marginTop: "10px",
                          padding: "14px 16px",
                          borderRadius: "12px",
                          border: "1px solid rgba(214, 185, 125, 0.38)",
                          background: "linear-gradient(180deg, rgba(214, 185, 125, 0.10), rgba(214, 185, 125, 0.04))",
                          color: "#d6b97d",
                          fontSize: "11px",
                          fontWeight: 600,
                          letterSpacing: "0.16em",
                          textAlign: "left",
                          cursor: "pointer",
                          boxShadow: "none",
                        }}
                      >
                        PAINEL ADMINISTRATIVO
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setShowAdvertisementForm(false);
                          resetAdvertisementForm();
                          setScreen("adminAdvertisements");
                          loadAdvertisements();
                        }}
                        style={{
                          width: "100%",
                          marginTop: "10px",
                          padding: "14px 16px",
                          borderRadius: "12px",
                          border: "1px solid rgba(214, 185, 125, 0.28)",
                          background: "rgba(214, 185, 125, 0.04)",
                          color: "#d6b97d",
                          fontSize: "11px",
                          fontWeight: 600,
                          letterSpacing: "0.16em",
                          textAlign: "left",
                          cursor: "pointer",
                          boxShadow: "none",
                        }}
                      >
                        PUBLICIDADE
                      </button>
              </>
            )}

            {(pwaInstallAvailable || pwaIosInstallAvailable) && (
              <div style={{ padding: "18px", borderBottom: "1px solid #242424" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "18px" }}>
                  <div>
                    <div style={{ color: "#f4ead7", fontSize: "10px", letterSpacing: "1.8px", marginBottom: "6px" }}>
                      ADICIONAR MOON AO CELULAR
                    </div>
                    <div style={{ color: "#f4ead7", fontSize: "10px", lineHeight: "1.5" }}>
                      Use a MOON pelo navegador ou adicione o ícone à tela inicial.
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleInstallMoon}
                    style={{
                      minWidth: "112px",
                      height: "38px",
                      borderRadius: "10px",
                      border: "1px solid #c9b58a",
                      background: "#15130f",
                      color: "#c9b58a",
                      fontSize: "9px",
                      letterSpacing: "1.5px",
                      cursor: "pointer",
                    }}
                  >
                    ADICIONAR
                  </button>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setSupportForm({
                  category: "question",
                  subject: "",
                  description: "",
                });
                setMessage("");
                setScreen("support");
              }}
              style={{
                width: "100%",
                minHeight: "58px",
                padding: "0 18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                border: "none",
                borderBottom: "1px solid #242424",
                background: "transparent",
                color: "#f4ead7",
                cursor: "pointer",
                fontSize: "10px",
                letterSpacing: "1.8px",
              }}
            >
              <span>SUPORTE</span>
              <span style={{ color: "#f4ead7", fontSize: "14px" }}>›</span>
            </button>

                    <button
              type="button"
              onClick={handleLogout}
              style={{
                width: "100%",
                minHeight: "58px",
                padding: "0 18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                border: "none",
                borderBottom: "1px solid #242424",
                background: "transparent",
                color: "#f4ead7",
                cursor: "pointer",
                fontSize: "10px",
                letterSpacing: "1.8px",
              }}
            >
              <span>SAIR DA CONTA</span>
              <span style={{ color: "#f4ead7", fontSize: "14px" }}>↗</span>
            </button>

            <div style={{ padding: "18px", borderBottom: "1px solid #242424" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "18px" }}>
                <div>
                  <div style={{ color: "#f4ead7", fontSize: "10px", letterSpacing: "1.8px", marginBottom: "7px", textAlign: "left" }}>
                    STATUS DE LEITURA
                  </div>
                </div>
                <button type="button" onClick={async () => {
                  const nextValue = !readReceiptsEnabled;
                  setReadReceiptsEnabled(nextValue);
                  setMessage("");
                  const { data: { user } } = await supabase.auth.getUser();
                  if (!user) return;
                  const { error } = await supabase.from("profiles").update({ read_receipts_enabled: nextValue }).eq("id", user.id);
                  if (error) {
                    setReadReceiptsEnabled(!nextValue);
                    setMessage("Não foi possível atualizar o status de leitura.");
                    console.error("ERRO AO ATUALIZAR STATUS DE LEITURA:", error);
                  }
                }} style={{ minWidth: "112px", height: "38px", borderRadius: "10px", border: readReceiptsEnabled ? "1px solid #c9b58a" : "1px solid #292929", background: readReceiptsEnabled ? "#15130f" : "transparent", color: readReceiptsEnabled ? "#c9b58a" : "#77736b", fontSize: "9px", letterSpacing: "1.5px", cursor: "pointer" }}>
                  {readReceiptsEnabled ? "ATIVADO" : "DESATIVADO"}
                </button>
              </div>
            </div>

            <div style={{ padding: "18px", borderBottom: "1px solid #242424" }}>
              <div style={{ color: "#f4ead7", fontSize: "10px", letterSpacing: "1.8px", marginBottom: "7px", textAlign: "left" }}>
                CONTEÚDO ÍNTIMO
              </div>
              <div style={{ color: "#f4ead7", fontSize: "9px", lineHeight: "1.5", marginBottom: "12px", maxWidth: "520px" }}>
                Escolha como o MOON deve lidar com conteúdo íntimo recebido em conversas.
              </div>
              <div style={{ display: "grid", gap: "7px" }}>
                {[
                  ["allow", "QUERO RECEBER", "Conteúdo íntimo recebido pode ser visualizado normalmente."],
                  ["confirm", "PEDIR CONFIRMAÇÃO", "O conteúdo fica oculto até você decidir se quer visualizar."],
                  ["block", "NÃO QUERO RECEBER", "Conteúdo íntimo recebido fica bloqueado."],
                ].map(([value, label, description]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={async () => {
                      const previousValue = intimateContentPreference;
                      setIntimateContentPreference(value);
                      setMessage("");
                      const { data: { user } } = await supabase.auth.getUser();
                      if (!user) return;
                      const { error } = await supabase
                        .from("profiles")
                        .update({ intimate_content_preference: value })
                        .eq("id", user.id);
                      if (error) {
                        setIntimateContentPreference(previousValue);
                        setMessage("Não foi possível atualizar a preferência de conteúdo íntimo.");
                        console.error("ERRO AO ATUALIZAR PREFERÊNCIA DE CONTEÚDO ÍNTIMO:", error);
                      }
                    }}
                    style={{
                      width: "100%",
                      padding: "12px 13px",
                      border: intimateContentPreference === value ? "1px solid #c9b58a" : "1px solid #292929",
                      background: intimateContentPreference === value ? "#15130f" : "transparent",
                      color: intimateContentPreference === value ? "#c9b58a" : "#77736b",
                      textAlign: "left",
                      cursor: "pointer",
                    }}
                  >
                    <div style={{ fontSize: "9px", letterSpacing: "1.2px", marginBottom: "5px" }}>{label}</div>
                    <div style={{ fontSize: "8px", lineHeight: "1.5", color: "#66625b" }}>{description}</div>
                  </button>
                ))}
              </div>
            </div>

            <div style={{ padding: "18px", borderBottom: "1px solid #242424" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "18px" }}>
                <div style={{ minWidth: 0 }}>
                  <div style={{ color: "#f4ead7", fontSize: "10px", letterSpacing: "1.8px", marginBottom: "7px", textAlign: "left" }}>
                    PROTEÇÃO DE FOTOS
                  </div>
                  <div style={{ color: "#f4ead7", fontSize: "9px", lineHeight: "1.5", maxWidth: "420px" }}>
                    Fotos recebidas ficam borradas até você decidir se quer visualizar.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const nextValue = !chatPhotoConfirmationEnabled;
                    setChatPhotoConfirmationEnabled(nextValue);
                    try {
                      if (currentUserId) {
                        window.localStorage.setItem(`moon-chat-photo-confirmation-${currentUserId}`, String(nextValue));
                      }
                    } catch (error) {
                      console.error("ERRO AO SALVAR PROTEÇÃO DE FOTOS:", error);
                    }
                  }}
                  style={{ minWidth: "112px", height: "38px", borderRadius: "10px", border: chatPhotoConfirmationEnabled ? "1px solid #c9b58a" : "1px solid #292929", background: chatPhotoConfirmationEnabled ? "#15130f" : "transparent", color: chatPhotoConfirmationEnabled ? "#c9b58a" : "#77736b", fontSize: "9px", letterSpacing: "1.5px", cursor: "pointer" }}
                >
                  {chatPhotoConfirmationEnabled ? "ATIVADO" : "DESATIVADO"}
                </button>
              </div>
            </div>

            <div style={{ padding: "18px", borderBottom: "1px solid #242424" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "18px" }}>
                <div>
                  <div style={{ color: "#f4ead7", fontSize: "10px", letterSpacing: "1.8px", marginBottom: "7px", textAlign: "left" }}>
                    OCULTAR PERFIL
                  </div>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    if (!currentUserId) {
                      setMessage("Usuário não encontrado.");
                      return;
                    }

                    const nextValue = !isProfileHidden;
                    const previousValue = isProfileHidden;

                    setIsProfileHidden(nextValue);
                    setMessage("");

                    try {
                      const { data: { user }, error: userError } = await supabase.auth.getUser();

                      if (userError) {
                        throw userError;
                      }

                      if (!user?.id) {
                        throw new Error("Usuário não encontrado.");
                      }

                      const { data: updatedProfile, error } = await supabase
                        .from("profiles")
                        .update({
                          is_hidden: nextValue,
                          updated_at: new Date().toISOString(),
                        })
                        .eq("id", user.id)
                        .select("id, is_hidden")
                        .single();

                      if (error) {
                        throw error;
                      }

                      if (!updatedProfile || updatedProfile.is_hidden !== nextValue) {
                        throw new Error("Não foi possível confirmar a alteração de visibilidade.");
                      }

                      setIsProfileHidden(updatedProfile.is_hidden === true);

                      if (userLocation.latitude !== null && userLocation.longitude !== null) {
                        await loadNearbyProfiles(
                          userLocation.latitude,
                          userLocation.longitude
                        );
                      }

                      if (screen === "map") {
                        await loadMapProfiles();
                      }

                      setMessage(
                        nextValue
                          ? "Seu perfil está oculto para outros usuários."
                          : "Seu perfil voltou a ficar visível."
                      );
                    } catch (error) {
                      setIsProfileHidden(previousValue);
                      console.error("ERRO AO ATUALIZAR VISIBILIDADE:", error);
                      setMessage(
                        error?.message ||
                        "Não foi possível atualizar a visibilidade do perfil."
                      );
                    }
                  }}
                  style={{
                    minWidth: "112px",
                    height: "38px",
                    borderRadius: "10px",
                    border: isProfileHidden ? "1px solid #c9b58a" : "1px solid #292929",
                    background: isProfileHidden ? "#15130f" : "transparent",
                    color: isProfileHidden ? "#c9b58a" : "#77736b",
                    fontSize: "9px",
                    letterSpacing: "1.5px",
                    cursor: "pointer",
                  }}
                >
                  {isProfileHidden ? "OCULTO" : "VISÍVEL"}
                </button>
              </div>
            </div>

            <div
              style={{
                minHeight: "58px",
                padding: "0 18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderBottom: "1px solid #242424",
              }}
            >
              <div>
                <div style={{ color: "#f4ead7", fontSize: "10px", letterSpacing: "1.8px" }}>
                  SONS DE NOTIFICAÇÃO
                </div>
              </div>

              <button
                type="button"
                onClick={() => setNotificationSoundEnabled((current) => !current)}
                style={{
                  minWidth: "112px",
                  height: "38px",
                  borderRadius: "10px",
                  border: notificationSoundEnabled ? "1px solid #c9b58a" : "1px solid #292929",
                  background: notificationSoundEnabled ? "#15130f" : "transparent",
                  color: notificationSoundEnabled ? "#c9b58a" : "#77736b",
                  fontSize: "9px",
                  letterSpacing: "1.5px",
                  cursor: "pointer",
                }}
              >
                {notificationSoundEnabled ? "ATIVADO" : "DESATIVADO"}
              </button>
            </div>

            <div style={{ minHeight: "68px", padding: "12px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", borderBottom: "1px solid #242424", boxSizing: "border-box" }}>
              <div style={{ minWidth: 0, flex: 1, textAlign: "left", alignSelf: "center" }}>
                <div style={{ color: "#f4ead7", fontSize: "10px", letterSpacing: "1.5px", marginBottom: "5px", textAlign: "left" }}>NOTIFICAÇÕES DO SITE</div>
                <div style={{ color: "#f4ead7", fontSize: "9px", lineHeight: "1.5", textAlign: "left" }}>Avisos de curtidas, mensagens e novidades. A permissão do navegador é necessária.</div>
              </div>
              <button type="button" onClick={toggleSiteNotifications} style={{ flexShrink: 0, minWidth: "112px", height: "38px", border: siteNotificationsEnabled ? "1px solid #c9b58a" : "1px solid #292929", borderRadius: "10px", background: siteNotificationsEnabled ? "#15130f" : "transparent", color: siteNotificationsEnabled ? "#c9b58a" : "#77736b", fontSize: "9px", letterSpacing: "1.2px", cursor: "pointer" }}>{siteNotificationsEnabled ? "ATIVADAS" : "ATIVAR"}</button>
            </div>

            <button
              type="button"
              onClick={() => {
                setChangePasswordOpen(true);
                setMessage("");
              }}
              style={{
                width: "100%",
                minHeight: "58px",
                padding: "0 18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                border: "none",
                borderBottom: "1px solid #242424",
                background: "transparent",
                color: "#f4ead7",
                cursor: "pointer",
                fontSize: "10px",
                letterSpacing: "1.8px",
              }}
            >
              <span>ALTERAR SENHA</span>
              <span style={{ color: "#f4ead7", fontSize: "14px" }}>›</span>
            </button>

            <div style={{ padding: "18px" }}>
              <div style={{ color: "#f4ead7", fontSize: "10px", letterSpacing: "1.8px", marginBottom: "7px" }}>
                USUÁRIOS BLOQUEADOS
              </div>
              <div style={{ color: "#f4ead7", fontSize: "10px", lineHeight: "1.6", marginBottom: "14px" }}>
                Veja e desbloqueie pessoas que você bloqueou.
              </div>

              {blockedUsersLoading ? (
                <MoonSkeleton rows={2} compact />
              ) : blockedUsers.length === 0 ? (
                <div style={{ color: "#f4ead7", fontSize: "10px", letterSpacing: "1px" }}>
                  NENHUM USUÁRIO BLOQUEADO
                </div>
              ) : (
                <div style={{ display: "grid", gap: "8px" }}>
                  {blockedUsers.map((blockedUser) => {
                    const birthDate = blockedUser.birth_date ? new Date(`${blockedUser.birth_date}T00:00:00`) : null;
                    const age = birthDate ? Math.floor((Date.now() - birthDate.getTime()) / (365.25 * 24 * 60 * 60 * 1000)) : null;

                    return (
                      <div
                        key={blockedUser.id}
                        style={{
                          minHeight: "52px",
                          padding: "0 12px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "12px",
                          border: "1px solid #242424",
                          background: "#090909",
                        }}
                      >
                        <div>
                          <div style={{ color: "#f4ead7", fontSize: "11px", letterSpacing: "1px" }}>
                            {blockedUser.name || "Usuário"}{age ? `, ${age}` : ""}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleUnblock(blockedUser)}
                          style={{
                            minWidth: "104px",
                            height: "34px",
                            border: "1px solid #c9b58a",
                            background: "transparent",
                            color: "#c9b58a",
                            fontSize: "8px",
                            letterSpacing: "1.4px",
                            cursor: "pointer",
                          }}
                        >
                          DESBLOQUEAR
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div style={{ marginTop: "18px", border: "1px solid #2b1b1b", background: "#0b0b0b" }}>
            <button
              type="button"
              onClick={() => { setDeleteAccountFeedback(""); setDeleteAccountOpen(true); setMessage(""); }}
              style={{
                width: "100%",
                minHeight: "58px",
                padding: "0 18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                border: "none",
                background: "transparent",
                color: "#b98989",
                cursor: "pointer",
                fontSize: "10px",
                letterSpacing: "1.8px",
              }}
            >
              <span>EXCLUIR MINHA CONTA</span>
              <span style={{ fontSize: "14px" }}>×</span>
            </button>
          </div>

          {changePasswordOpen && (
            <div
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 1000,
                background: "rgba(0,0,0,0.82)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "20px",
              }}
              onClick={() => { if (!changePasswordLoading) setChangePasswordOpen(false); }}
            >
              <div
                style={{
                  width: "100%",
                  maxWidth: "430px",
                  padding: "28px",
                  border: "1px solid #2d2922",
                  background: "#0b0b0b",
                }}
                onClick={(event) => event.stopPropagation()}
              >
                <div style={{ color: "#f4ead7", fontSize: "14px", letterSpacing: "2px", marginBottom: "10px", textAlign: "center" }}>
                  ALTERAR SENHA
                </div>
                <p style={{ color: "#f4ead7", fontSize: "10px", lineHeight: "1.7", margin: "0 0 22px", textAlign: "center" }}>
                  Confirme sua senha atual e escolha uma nova senha para sua conta.
                </p>

                <div style={{ display: "grid", gap: "10px" }}>
                  <input
                    type="password"
                    placeholder="SENHA ATUAL"
                    value={changePasswordForm.currentPassword}
                    onChange={(event) => setChangePasswordForm((prev) => ({ ...prev, currentPassword: event.target.value }))}
                    disabled={changePasswordLoading}
                    autoComplete="current-password"
                    style={{ width: "100%", boxSizing: "border-box" }}
                  />
                  <input
                    type="password"
                    placeholder="NOVA SENHA"
                    value={changePasswordForm.newPassword}
                    onChange={(event) => setChangePasswordForm((prev) => ({ ...prev, newPassword: event.target.value }))}
                    disabled={changePasswordLoading}
                    autoComplete="new-password"
                    style={{ width: "100%", boxSizing: "border-box" }}
                  />
                  <input
                    type="password"
                    placeholder="CONFIRMAR NOVA SENHA"
                    value={changePasswordForm.confirmPassword}
                    onChange={(event) => setChangePasswordForm((prev) => ({ ...prev, confirmPassword: event.target.value }))}
                    disabled={changePasswordLoading}
                    autoComplete="new-password"
                    style={{ width: "100%", boxSizing: "border-box" }}
                  />
                  <div style={{ color: "#f4ead7", fontSize: "9px", lineHeight: "1.5", letterSpacing: "0.5px" }}>
                    A nova senha deve ter pelo menos 8 caracteres.
                  </div>
                  {changePasswordFeedback && (
                    <div style={{ color: "#c99a9a", fontSize: "9px", lineHeight: "1.5", padding: "10px", border: "1px solid rgba(201,154,154,.25)", background: "rgba(120,40,40,.08)" }}>
                      {changePasswordFeedback}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={handleChangePassword}
                    disabled={changePasswordLoading}
                    style={{
                      minHeight: "46px",
                      marginTop: "4px",
                      border: "1px solid #c9b58a",
                      background: "#15130f",
                      color: "#c9b58a",
                      fontSize: "9px",
                      letterSpacing: "1.5px",
                      cursor: changePasswordLoading ? "wait" : "pointer",
                    }}
                  >
                    {changePasswordLoading ? "ALTERANDO..." : "ALTERAR SENHA"}
                  </button>
                  <button
                    type="button"
                    disabled={changePasswordLoading}
                    onClick={() => setChangePasswordOpen(false)}
                    style={{
                      minHeight: "46px",
                      border: "1px solid #292929",
                      background: "transparent",
                      color: "#f4ead7",
                      fontSize: "9px",
                      letterSpacing: "1.5px",
                      cursor: changePasswordLoading ? "not-allowed" : "pointer",
                    }}
                  >
                    CANCELAR
                  </button>
                </div>
              </div>
            </div>
          )}

          {deleteAccountOpen && (
            <div
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 1000,
                background: "rgba(0,0,0,0.82)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "20px",
              }}
              onClick={() => { if (!deleteAccountLoading) setDeleteAccountOpen(false); }}
            >
              <div
                style={{
                  width: "100%",
                  maxWidth: "430px",
                  padding: "28px",
                  border: "1px solid #3a3030",
                  background: "#0b0b0b",
                  textAlign: "center",
                }}
                onClick={(event) => event.stopPropagation()}
              >
                <div style={{ color: "#f4ead7", fontSize: "14px", letterSpacing: "2px", marginBottom: "16px" }}>
                  EXCLUIR CONTA?
                </div>
                <p style={{ color: "#f4ead7", fontSize: "11px", lineHeight: "1.7", margin: "0 0 24px" }}>
                  Essa ação é permanente. Seu perfil, fotos, curtidas, bloqueios, denúncias, conversas e demais dados vinculados à conta serão excluídos.
                </p>
                {deleteAccountFeedback && (
                  <div style={{ color: "#c99a9a", fontSize: "9px", lineHeight: "1.5", padding: "10px", marginBottom: "12px", border: "1px solid rgba(201,154,154,.25)", background: "rgba(120,40,40,.08)" }}>
                    {deleteAccountFeedback}
                  </div>
                )}
                <div style={{ display: "grid", gap: "8px" }}>
                  <button
                    type="button"
                    disabled={deleteAccountLoading}
                    onClick={handleDeleteAccount}
                    style={{
                      minHeight: "46px",
                      border: "1px solid #8f5f5f",
                      background: "#171010",
                      color: "#c99a9a",
                      fontSize: "9px",
                      letterSpacing: "1.5px",
                      cursor: deleteAccountLoading ? "wait" : "pointer",
                    }}
                  >
                    {deleteAccountLoading ? "EXCLUINDO..." : "SIM, EXCLUIR MINHA CONTA"}
                  </button>
                  <button
                    type="button"
                    disabled={deleteAccountLoading}
                    onClick={() => setDeleteAccountOpen(false)}
                    style={{
                      minHeight: "46px",
                      border: "1px solid #292929",
                      background: "transparent",
                      color: "#f4ead7",
                      fontSize: "9px",
                      letterSpacing: "1.5px",
                      cursor: deleteAccountLoading ? "not-allowed" : "pointer",
                    }}
                  >
                    CANCELAR
                  </button>
                </div>
              </div>
            </div>
          )}

          <div style={{ marginTop: "18px", border: "1px solid #242424", background: "#0b0b0b" }}>
            <button
              type="button"
              onClick={() => { setLegalPage("terms"); setMessage(""); }}
              style={{
                width: "100%",
                minHeight: "58px",
                padding: "0 18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                border: "none",
                borderBottom: "1px solid #242424",
                background: "transparent",
                color: "#f4ead7",
                cursor: "pointer",
                fontSize: "10px",
                letterSpacing: "1.8px",
              }}
            >
              <span>TERMOS DE USO</span>
              <span style={{ color: "#f4ead7", fontSize: "14px" }}>›</span>
            </button>

            <button
              type="button"
              onClick={() => { setLegalPage("privacy"); setMessage(""); }}
              style={{
                width: "100%",
                minHeight: "58px",
                padding: "0 18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                border: "none",
                background: "transparent",
                color: "#f4ead7",
                cursor: "pointer",
                fontSize: "10px",
                letterSpacing: "1.8px",
              }}
            >
              <span>POLÍTICA DE PRIVACIDADE</span>
              <span style={{ color: "#f4ead7", fontSize: "14px" }}>›</span>
            </button>


            <button
              type="button"
              onClick={() => { setLegalPage("cookies"); setMessage(""); }}
              style={{
                width: "100%",
                minHeight: "58px",
                padding: "0 18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                border: "none",
                background: "transparent",
                color: "#f4ead7",
                cursor: "pointer",
                fontSize: "10px",
                letterSpacing: "1.8px",
              }}
            >
              <span>POLÍTICA DE COOKIES</span>
              <span style={{ color: "#f4ead7", fontSize: "14px" }}>›</span>
            </button>
          </div>

          {message && (
            <p className="form-subtitle" style={{ marginTop: "20px", textAlign: "center" }}>
              {message}
            </p>
          )}

        </section>
      )}

      {/* MAPA MOON */}

      {screen === "map" && (
        <section style={{ position: "fixed", inset: 0, zIndex: 1500, width: "100vw", height: "100dvh", maxWidth: "none", minHeight: "100dvh", padding: 0, margin: 0, overflow: "hidden", background: "#080b10" }}>

          <button type="button" onClick={() => { setScreen("inside"); setMessage(""); setSelectedMapPoint(null); setMapCenterRequest(null); setSelectedMapProfile(null); }} aria-label="Voltar" style={{ position: "absolute", zIndex: 1600, top: "max(14px, env(safe-area-inset-top))", left: "14px", width: "42px", height: "42px", border: "1px solid rgba(244,234,215,.28)", borderRadius: "50%", background: "rgba(8,10,14,.62)", backdropFilter: "blur(14px)", color: "#f4ead7", fontSize: "22px", cursor: "pointer" }}>‹</button>

          {(() => {
            const defaultCenter = [-15.793889, -47.882778];
            const currentCenter = userLocation.latitude !== null && userLocation.longitude !== null
              ? [userLocation.latitude, userLocation.longitude]
              : defaultCenter;
            const mapCenter = mapCenterRequest || currentCenter;

            return (
              <div style={{ position: "absolute", inset: 0 }}>
                <div style={{ position: "absolute", zIndex: 1500, top: "max(14px, env(safe-area-inset-top))", right: "14px", display: "flex", gap: "8px" }}>
                  <button type="button" onClick={() => setShowMapFilters((current) => !current)} aria-label="Filtros do mapa" style={{ width: "42px", height: "42px", border: "1px solid rgba(201,181,138,.55)", borderRadius: "50%", background: "rgba(8,10,14,.72)", backdropFilter: "blur(14px)", color: "#f4ead7", fontSize: "17px", cursor: "pointer" }}>☷</button>
                  <button type="button" onClick={() => { if (userLocation.latitude === null || userLocation.longitude === null) { handleUseLocation(); return; } setMapCenterRequest([userLocation.latitude, userLocation.longitude]); setSelectedMapPoint({ latitude: userLocation.latitude, longitude: userLocation.longitude }); }} aria-label="Minha localização" style={{ width: "42px", height: "42px", border: "1px solid rgba(201,181,138,.55)", borderRadius: "50%", background: "rgba(8,10,14,.72)", backdropFilter: "blur(14px)", color: "#f4ead7", fontSize: "17px", cursor: "pointer" }}>◎</button>
                </div>
                {showMapFilters && (
                  <div style={{ position: "absolute", zIndex: 1550, top: "max(66px, calc(env(safe-area-inset-top) + 58px))", right: "14px", width: "min(340px, calc(100% - 28px))", boxSizing: "border-box", padding: "14px", border: "1px solid rgba(201,181,138,.35)", borderRadius: "16px", background: "rgba(8,10,14,.94)", backdropFilter: "blur(18px)", boxShadow: "0 14px 40px rgba(0,0,0,.45)" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px" }}>
                      <label style={{ color: "#f4ead7", fontSize: "8px", letterSpacing: "1.2px" }}>IDADE<select value={`${minAge}-${maxAge}`} onChange={(event) => { const [min, max] = event.target.value.split("-").map(Number); setMinAge(min); setMaxAge(max); }} style={{ width: "100%", marginTop: "6px", background: "#101010", color: "#e9dfcd", border: "1px solid #292929", padding: "10px", outline: "none" }}>
                        <option value="18-65">18 - 65+</option><option value="18-25">18 - 25</option><option value="26-35">26 - 35</option><option value="36-45">36 - 45</option><option value="46-55">46 - 55</option><option value="56-65">56 - 65+</option>
                      </select></label>
                      <label style={{ color: "#f4ead7", fontSize: "8px", letterSpacing: "1.2px" }}>IDENTIDADE<select value={identityFilter[0] || ""} onChange={(event) => setIdentityFilter(event.target.value ? [event.target.value] : [])} style={{ width: "100%", marginTop: "6px", background: "#101010", color: "#e9dfcd", border: "1px solid #292929", padding: "10px", outline: "none" }}>
                        <option value="">Todas</option><option value="Homem cis">Homem cis</option><option value="Homem trans">Homem trans</option><option value="Não binário">Não binário</option>
                      </select></label>
                      <label style={{ color: "#f4ead7", fontSize: "8px", letterSpacing: "1.2px" }}>SEXUALIDADE<select value={sexualityFilter[0] || ""} onChange={(event) => setSexualityFilter(event.target.value ? [event.target.value] : [])} style={{ width: "100%", marginTop: "6px", background: "#101010", color: "#e9dfcd", border: "1px solid #292929", padding: "10px", outline: "none" }}>
                        <option value="">Todas</option><option value="Gay">Gay</option><option value="Bissexual">Bissexual</option><option value="Pansexual">Pansexual</option><option value="Outra">Outra</option>
                      </select></label>
                      <label style={{ color: "#f4ead7", fontSize: "8px", letterSpacing: "1.2px" }}>POSIÇÃO<select value={positionFilter[0] || ""} onChange={(event) => setPositionFilter(event.target.value ? [event.target.value] : [])} style={{ width: "100%", marginTop: "6px", background: "#101010", color: "#e9dfcd", border: "1px solid #292929", padding: "10px", outline: "none" }}>
                        <option value="">Todas</option><option value="Ativo">Ativo</option><option value="Passivo">Passivo</option><option value="Versátil">Versátil</option>
                      </select></label>
                      <label style={{ color: "#f4ead7", fontSize: "8px", letterSpacing: "1.2px", gridColumn: "1 / -1" }}>DISPONIBILIDADE<select value={availabilityFilter[0] || ""} onChange={(event) => setAvailabilityFilter(event.target.value ? [event.target.value] : [])} style={{ width: "100%", marginTop: "6px", background: "#101010", color: "#e9dfcd", border: "1px solid #292929", padding: "10px", outline: "none" }}>
                        <option value="">Todas</option><option value="Agora">Agora</option><option value="Mais tarde">Mais tarde</option><option value="Outro dia">Outro dia</option><option value="Conversar">Conversar</option>
                      </select></label>
                    </div>
                  </div>
                )}

                <div style={{ position: "relative", width: "100%", height: "100dvh", minHeight: "100dvh", overflow: "hidden", border: "1px solid #292929", background: "#090909" }}>
                <MapContainer center={currentCenter} zoom={12} scrollWheelZoom style={{ position: "absolute", inset: 0, width: "100%", height: "100dvh", background: "#080b10" }}>
                  <TileLayer attribution='&copy; OpenStreetMap contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" className="moon-dark-map-tiles" />
                  <MapClickHandler onSelect={(point) => { setSelectedMapPoint(point); setMapCenterRequest([point.latitude, point.longitude]); }} />
                  <MapCenterController center={mapCenterRequest} zoom={14} />

                  {userLocation.latitude !== null && userLocation.longitude !== null && (
                    <>
                      <CircleMarker center={[userLocation.latitude, userLocation.longitude]} radius={13} pathOptions={{ color: "#ffffff", fillColor: "#c9b58a", fillOpacity: 1, weight: 3 }} />
                      <CircleMarker center={[userLocation.latitude, userLocation.longitude]} radius={5} pathOptions={{ color: "#090909", fillColor: "#090909", fillOpacity: 1, weight: 1 }} />
                      <Circle center={[userLocation.latitude, userLocation.longitude]} radius={mapRadius * 1000} pathOptions={{ color: "#c9b58a", fillColor: "#c9b58a", fillOpacity: 0.05, weight: 1 }} />
                    </>
                  )}

                  {filteredMapProfiles.map((profile, index) => {
                    const baseLat = Number(profile.latitude);
                    const baseLng = Number(profile.longitude);
                    const seed = String(profile.id || index).split("").reduce((total, char) => total + char.charCodeAt(0), 0);
                    const offsetLat = (((seed % 17) - 8) * 0.0009);
                    const offsetLng = ((((Math.floor(seed / 17)) % 17) - 8) * 0.0009);

                    return (
                      <CircleMarker
                        key={profile.id}
                        center={[baseLat + offsetLat, baseLng + offsetLng]}
                        radius={11}
                        pathOptions={{ color: "#f4ead7", fillColor: "#c9b58a", fillOpacity: 1, weight: 3 }}
                        eventHandlers={{ click: () => handleMapProfileSelect(profile) }}
                      />
                    );
                  })}

                  {selectedMapPoint && (
                    <>
                      <Circle center={[selectedMapPoint.latitude, selectedMapPoint.longitude]} radius={180} pathOptions={{ color: "#f4ead7", fillColor: "#f4ead7", fillOpacity: 0.08, weight: 2 }} />
                      <CircleMarker center={[selectedMapPoint.latitude, selectedMapPoint.longitude]} radius={15} pathOptions={{ color: "#ffffff", fillColor: "#f4ead7", fillOpacity: 1, weight: 4 }} />
                      <CircleMarker center={[selectedMapPoint.latitude, selectedMapPoint.longitude]} radius={5} pathOptions={{ color: "#090909", fillColor: "#090909", fillOpacity: 1, weight: 1 }} />
                    </>
                  )}
                </MapContainer>

                {selectedMapProfile && (
                  <div style={{ position: "absolute", zIndex: 1200, left: "50%", bottom: "16px", transform: "translateX(-50%)", width: "min(360px, calc(100% - 32px))", padding: "12px", border: "1px solid #c9b58a", background: "rgba(5,5,5,0.97)", display: "flex", alignItems: "center", gap: "12px", boxSizing: "border-box" }}>
                    <div style={{ width: "64px", height: "64px", flexShrink: 0, overflow: "hidden", border: "1px solid #292929", background: "#111" }}>
                      {selectedMapProfile.photoUrl ? (
                        <img src={captureShieldActive ? undefined : selectedMapProfile.photoUrl} alt={selectedMapProfile.name || "Perfil"} {...protectedMediaProps} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                      ) : (
                        <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "#f4ead7", fontSize: "18px" }}>
                          {selectedMapProfile.name?.charAt(0)?.toUpperCase() || "M"}
                        </div>
                      )}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ color: "#f4ead7", fontSize: "14px", fontWeight: 600, marginBottom: "5px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {selectedMapProfile.name || "Perfil"}{selectedMapProfile.birth_date ? ` · ${calculateAge(selectedMapProfile.birth_date)} anos` : ""}
                      </div>
                      <div style={{ color: "#c9b58a", fontSize: "9px", letterSpacing: "1px", marginBottom: "8px" }}>
                        {selectedMapProfile.distance_km != null ? `${Number(selectedMapProfile.distance_km).toFixed(1).replace(".", ",")} KM` : "PERFIL PRÓXIMO"}
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                        <button type="button" onClick={(event) => { event.stopPropagation(); handleLike(selectedMapProfile.id, selectedMapProfile); }} style={{ minHeight: "30px", padding: "0 10px", border: "1px solid #c9b58a", borderRadius: "9px", background: "rgba(201,181,138,.12)", color: "#f4ead7", fontSize: "8px", letterSpacing: "1px", cursor: "pointer" }}>♡ CURTIR</button>
                        <button type="button" onClick={(event) => { event.stopPropagation(); handleChat(selectedMapProfile, "map"); }} style={{ minHeight: "30px", padding: "0 10px", border: "1px solid #c9b58a", borderRadius: "9px", background: "#c9b58a", color: "#090909", fontSize: "8px", letterSpacing: "1px", cursor: "pointer" }}>✉ MENSAGEM</button>
                        <button type="button" onClick={(event) => { event.stopPropagation(); handleViewMapProfile(selectedMapProfile); }} style={{ minHeight: "30px", padding: "0 10px", border: "1px solid #292929", borderRadius: "9px", background: "transparent", color: "#c9b58a", fontSize: "8px", letterSpacing: "1px", cursor: "pointer" }}>
                          {selectedMapProfileLoading ? "CARREGANDO..." : "VER PERFIL"}
                        </button>
                      </div>
                    </div>
                    <button type="button" onClick={() => setSelectedMapProfile(null)} aria-label="Fechar" style={{ alignSelf: "flex-start", width: "24px", height: "24px", padding: 0, border: "1px solid #292929", background: "transparent", color: "#f4ead7", fontSize: "12px", cursor: "pointer" }}>×</button>
                  </div>
                )}

                {!selectedMapPoint && (
                  <div className="moon-map-toast" role="status" aria-live="polite">
                    TOQUE NO MAPA PARA ESCOLHER UMA REGIÃO
                  </div>
                )}

                {selectedMapPoint && (
                  <button type="button" onClick={() => { setMapCenterRequest([selectedMapPoint.latitude, selectedMapPoint.longitude]); loadMapProfiles(selectedMapPoint.latitude, selectedMapPoint.longitude, mapRadius); setShowMapProfilesPanel(true); }} style={{ position: "absolute", zIndex: 1550, top: "max(68px, calc(env(safe-area-inset-top) + 58px))", left: "50%", transform: "translateX(-50%)", padding: "11px 18px", border: "1px solid rgba(201,181,138,.78)", borderRadius: "999px", background: "rgba(8,10,14,.88)", backdropFilter: "blur(16px)", color: "#f4ead7", fontSize: "9px", fontWeight: 700, letterSpacing: ".7px", whiteSpace: "nowrap", boxShadow: "0 8px 28px rgba(0,0,0,.35)", cursor: "pointer" }}>
                    {mapProfilesLoading ? "PESQUISANDO..." : "⌕  PESQUISAR NESTA REGIÃO"}
                  </button>
                )}

                <div style={{ position: "absolute", zIndex: 1000, left: "16px", bottom: "16px", padding: "13px 14px", border: "1px solid #292929", background: "rgba(5,5,5,0.94)", minWidth: "210px" }}>
                  <div style={{ color: "#f4ead7", fontSize: "8px", letterSpacing: "1.5px", marginBottom: "9px" }}>RAIO DE BUSCA</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <input type="range" min="1" max="100" value={mapRadius} onChange={(event) => setMapRadius(Number(event.target.value))} style={{ flex: 1, accentColor: "#c9b58a" }} />
                    <span style={{ color: "#c9b58a", fontSize: "9px", letterSpacing: "1px", minWidth: "40px", textAlign: "right" }}>{mapRadius} KM</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => !mapProfilesLoading && setShowMapProfilesPanel((current) => !current)}
                  style={{ position: "absolute", zIndex: 1000, right: "16px", bottom: "16px", padding: "11px 13px", border: "1px solid #c9b58a", background: "rgba(5,5,5,0.96)", color: "#f4ead7", fontSize: "8px", letterSpacing: "1.1px", cursor: mapProfilesLoading ? "default" : "pointer", fontWeight: 600 }}
                >
                  {mapProfilesLoading ? "BUSCANDO PERFIS..." : `${filteredMapProfiles.length} ${filteredMapProfiles.length === 1 ? "PERFIL ENCONTRADO" : "PERFIS ENCONTRADOS"}`}
                </button>

                {showMapProfilesPanel && !mapProfilesLoading && (
                  <div style={{ position: "absolute", zIndex: 1100, right: "16px", bottom: "62px", width: "min(300px, calc(100% - 32px))", maxHeight: "320px", overflowY: "auto", border: "1px solid #c9b58a", background: "rgba(5,5,5,0.98)", padding: "12px", boxSizing: "border-box" }}>
                    <div style={{ color: "#c9b58a", fontSize: "8px", letterSpacing: "1.5px", marginBottom: "10px" }}>PERFIS ENCONTRADOS</div>
                    {filteredMapProfiles.length === 0 ? (
                      <div style={{ color: "#f4ead7", fontSize: "9px", lineHeight: "1.6" }}>Nenhum perfil encontrado neste raio.</div>
                    ) : (
                      filteredMapProfiles.map((profile) => (
                        <button
                          key={profile.id}
                          type="button"
                          onClick={(event) => { event.stopPropagation(); handleViewMapProfile(profile); }}
                          style={{ width: "100%", display: "flex", alignItems: "center", gap: "10px", padding: "9px 0", border: 0, borderBottom: "1px solid #202020", background: "transparent", color: "#f4ead7", textAlign: "left", cursor: "pointer" }}
                        >
                          <div style={{ width: "38px", height: "38px", flexShrink: 0, border: "1px solid #c9b58a", background: "#111", display: "flex", alignItems: "center", justifyContent: "center", color: "#c9b58a", fontSize: "13px" }}>
                            {profile.name?.charAt(0)?.toUpperCase() || "M"}
                          </div>
                          <div style={{ minWidth: 0, flex: 1 }}>
                            <div style={{ color: "#f4ead7", fontSize: "11px", fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{profile.name || "Perfil"}</div>
                            <div style={{ color: "#c9b58a", fontSize: "8px", letterSpacing: "0.8px", marginTop: "4px" }}>{profile.distance_km != null ? `${Number(profile.distance_km).toFixed(1).replace(".", ",")} KM` : "PERFIL PRÓXIMO"}</div>
                          </div>
                          <span style={{ color: "#c9b58a", fontSize: "9px", letterSpacing: "1px" }}>VER</span>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
              </div>
            );
          })()}


          {message && <p style={{ color: "#c9b58a", fontSize: "10px", textAlign: "center", marginTop: "14px" }}>{message}</p>}
        </section>
      )}

      <style>{`
        .moon-dark-map-tiles {
          filter: invert(100%) hue-rotate(180deg) brightness(.76) contrast(.92) saturate(.72);
        }
        .moon-map-toast {
          position: absolute;
          z-index: 1600;
          top: max(76px, calc(env(safe-area-inset-top) + 68px));
          left: 50%;
          transform: translateX(-50%);
          width: max-content;
          max-width: calc(100% - 36px);
          box-sizing: border-box;
          padding: 11px 16px;
          border: 1px solid rgba(201,181,138,.48);
          border-radius: 999px;
          background: rgba(8,10,14,.88);
          color: #f4ead7;
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 1px;
          text-align: center;
          box-shadow: 0 8px 26px rgba(0,0,0,.3);
          backdrop-filter: blur(14px);
          pointer-events: none;
          opacity: 0;
          animation: moonMapToast 4s ease forwards;
        }
        @keyframes moonMapToast {
          0% { opacity: 0; transform: translate(-50%, -8px); }
          12%, 76% { opacity: 1; transform: translate(-50%, 0); }
          100% { opacity: 0; transform: translate(-50%, -5px); }
        }
        @keyframes moonEventsFlash {
          0% { opacity: 0; }
          18% { opacity: 1; }
          62% { opacity: 0.88; }
          100% { opacity: 0; }
        }

        @keyframes moonEventLight {
          0% { opacity: 0; transform: scale(0.2) translateY(8px); }
          28% { opacity: 1; transform: scale(1.25) translateY(0); }
          100% { opacity: 0; transform: scale(0.45) translateY(-18px); }
        }

        @keyframes moonEventsTitle {
          0% { opacity: 0; transform: translate(-50%, -50%) scale(0.82); filter: blur(5px); }
          45% { opacity: 1; transform: translate(-50%, -50%) scale(1.04); filter: blur(0); }
          100% { opacity: 0; transform: translate(-50%, -50%) scale(1.08); filter: blur(0); }
        }
      `}</style>

      {screen === "organizerSubscription" && (
        <section className="form-screen">
          <button className="back-button" onClick={() => { setScreen("inside"); setMessage(""); }}>VOLTAR</button>
          <div className="moon-logo">MOON</div>
          <h1>MOON EVENTOS</h1>
          <p className="form-subtitle">Ative sua modalidade profissional para divulgar seus eventos.</p>
          <div style={{ marginTop: "20px", padding: "22px", border: "1px solid rgba(201,181,138,.4)", borderRadius: "14px", background: "linear-gradient(145deg, rgba(201,181,138,.10), #0b0b0b)", textAlign: "left" }}>
            <div style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "2px" }}>ASSINATURA MENSAL</div>
            <div style={{ color: "#f4ead7", fontSize: "30px", marginTop: "10px" }}>R$ 19,90<span style={{ color: "#f4ead7", fontSize: "11px" }}>/mês</span></div>
            <p style={{ color: "#f4ead7", fontSize: "11px", lineHeight: 1.7 }}>Perfil profissional para promoters, produtores, baladas e estabelecimentos. Publique quantos eventos quiser, sujeitos à análise da equipe MOON.</p>
            <button type="button" disabled={organizerActionLoading} onClick={startOrganizerSubscriptionCheckout} style={{ width: "100%", minHeight: "48px", border: "1px solid #c9b58a", borderRadius: "10px", background: "#c9b58a", color: "#080706", fontWeight: 700, letterSpacing: "1px", cursor: organizerActionLoading ? "wait" : "pointer" }}>{organizerActionLoading ? "PREPARANDO..." : "ASSINAR E CONTINUAR"}</button>
          </div>
          {organizerActionStatus && <p role="status" className="form-subtitle">{organizerActionStatus}</p>}
        </section>
      )}

      {screen === "organizerSetup" && (
        <section className="form-screen">
          <button className="back-button" onClick={() => setScreen("inside")}>VOLTAR</button>
          <div className="moon-logo">MOON</div>
          <h1>Seu perfil profissional</h1>
          <p className="form-subtitle">Conte às pessoas qual estabelecimento, festa ou projeto você representa.</p>
          <form onSubmit={saveOrganizerProfile}>
            <input value={organizerSetupForm.display_name} onChange={(e) => setOrganizerSetupForm((v) => ({ ...v, display_name: e.target.value }))} placeholder="Nome público do perfil" maxLength={80} required />
            <select value={organizerSetupForm.organization_type} onChange={(e) => setOrganizerSetupForm((v) => ({ ...v, organization_type: e.target.value }))} style={{ width: "100%", marginTop: "12px", padding: "13px", borderRadius: "10px", background: "#0b0b0b", border: "1px solid #292929", color: "#f4ead7" }}>
              <option value="promoter">Promoter</option><option value="nightclub">Balada / casa noturna</option><option value="producer">Produtora de eventos</option><option value="venue">Estabelecimento / espaço</option><option value="party">Festa / marca de eventos</option><option value="other">Outro</option>
            </select>
            <input value={organizerSetupForm.city} onChange={(e) => setOrganizerSetupForm((v) => ({ ...v, city: e.target.value }))} placeholder="Cidade" maxLength={100} style={{ marginTop: "12px" }} />
            <textarea value={organizerSetupForm.description} onChange={(e) => setOrganizerSetupForm((v) => ({ ...v, description: e.target.value }))} placeholder="Descrição do perfil (opcional)" maxLength={1200} rows={5} style={{ width: "100%", boxSizing: "border-box", marginTop: "12px", padding: "13px", borderRadius: "10px", background: "#0b0b0b", border: "1px solid #292929", color: "#f4ead7" }} />
            {organizerActionStatus && <p className="form-subtitle">{organizerActionStatus}</p>}
            <button type="submit" disabled={organizerActionLoading} style={{ width: "100%", minHeight: "48px", marginTop: "14px" }}>{organizerActionLoading ? "SALVANDO..." : "CRIAR PERFIL PROFISSIONAL"}</button>
          </form>
        </section>
      )}

      {/* EVENTOS */}

      {screen === "events" && (
        <section style={{ width: "100%", maxWidth: "700px", minHeight: "100vh", padding: "8px 20px 110px", position: "relative" }}>
          <button type="button" onClick={() => { setScreen("inside"); setMessage(""); window.scrollTo({ top: 0, behavior: "smooth" }); }} aria-label="Voltar para a MOON" style={{ display: "inline-flex", alignItems: "center", gap: 8, margin: "0 0 8px 2px", padding: "7px 0", border: 0, background: "transparent", color: "#FFFFFF", fontSize: 12, fontWeight: 500, letterSpacing: ".3px", cursor: "pointer" }}><span style={{ fontSize: 19, lineHeight: 1 }}>‹</span> Voltar</button>
          <div style={{ padding: "0px 2px 12px", marginBottom: 4 }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center", padding: "5px 6px 5px 14px", border: "1px solid #3A3A3A", borderRadius: 999, background: "linear-gradient(135deg,#222,#101010)", boxShadow: "0 12px 30px rgba(0,0,0,.25)" }}>
              <span style={{ color: "#C9B58A", fontSize: 18 }}>⌕</span>
              <input type="text" value={eventSearchDraft} onChange={(event) => { setEventSearchDraft(event.target.value); setEventSearchTerm(event.target.value); }} placeholder="Buscar eventos, lugares ou grupos..." style={{ flex: 1, minWidth: 0, border: "none", background: "transparent", color: "#FFFFFF", outline: "none", fontSize: 13, padding: "11px 0" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginTop: 16, padding: 5, borderRadius: 999, background: "#242424", border: "1px solid #414141" }}>
              {[ ["EVENTOS", "eventos"], ["GRUPOS", "grupos"] ].map(([label, tab]) => (
                <button key={tab} type="button" onClick={() => { setEventsTab(tab); setMessage(""); if (tab === "eventos") loadPublicEvents(); }} style={{ minHeight: 45, border: eventsTab === tab ? "1px solid rgba(201,181,138,.7)" : "1px solid transparent", borderRadius: 999, background: eventsTab === tab ? "linear-gradient(135deg,rgba(201,181,138,.28),rgba(201,181,138,.12))" : "transparent", color: "#FFFFFF", fontSize: 12, fontWeight: 700, letterSpacing: 1, cursor: "pointer" }}>{label}</button>
              ))}
            </div>
          </div>
          {eventsTab === "eventos" ? (
          <>
          {eventsIntroActive && (
            <div aria-hidden="true" style={{ position: "fixed", inset: 0, zIndex: 1990, pointerEvents: "none", overflow: "hidden", background: "radial-gradient(circle at 50% 48%, rgba(201,181,138,0.10) 0%, rgba(5,5,5,0.72) 32%, rgba(5,5,5,0.96) 78%)", animation: "moonEventsFlash 1.1s ease-out forwards" }}>
              {[
                ["9%", "22%", "0.0s", "18px"], ["18%", "64%", "0.12s", "10px"], ["31%", "34%", "0.22s", "14px"], ["47%", "18%", "0.08s", "8px"], ["58%", "76%", "0.18s", "16px"], ["72%", "30%", "0.28s", "11px"], ["84%", "62%", "0.10s", "15px"], ["93%", "18%", "0.24s", "9px"]
              ].map(([left, top, delay, size], index) => (
                <span key={index} style={{ position: "absolute", left, top, width: size, height: size, borderRadius: "50%", background: "rgba(244,234,215,0.92)", boxShadow: "0 0 18px rgba(201,181,138,0.65)", animation: `moonEventLight 0.82s ${delay} ease-out forwards`, opacity: 0 }} />
              ))}
              <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", color: "#f4ead7", fontSize: "clamp(22px, 6vw, 34px)", fontWeight: 500, letterSpacing: "0.28em", paddingLeft: "0.28em", textShadow: "0 0 26px rgba(201,181,138,0.38)", animation: "moonEventsTitle 0.85s ease-out forwards" }}>EVENTOS</div>
            </div>
          )}


          {organizerProfile && <button type="button" onClick={openEventPublisher} style={{ width: "100%", minHeight: "52px", marginBottom: "18px", border: "1px solid #c9b58a", borderRadius: "12px", background: "linear-gradient(135deg, rgba(201,181,138,.16), rgba(201,181,138,.04))", color: "#f4ead7", fontSize: "10px", fontWeight: 700, letterSpacing: "2px", cursor: "pointer", boxShadow: "0 12px 30px rgba(0,0,0,.24)" }}>＋ PUBLICAR EVENTO</button>}

          <div style={{ marginTop: "-6px", marginBottom: "18px", padding: "12px 14px", border: "1px solid #242424", borderRadius: "10px", background: "#0b0b0b", color: "#FFFFFF", fontSize: "11px", lineHeight: "1.75", textAlign: "center" }}>
            Os eventos passam por análise antes da publicação. A publicação pode ocorrer em até <strong style={{ color: "#c9b58a", fontWeight: 500 }}>24 horas</strong>. Caso seja necessário algum ajuste ou esclarecimento, a equipe MOON entrará em contato.
          </div>

          {getFilteredPublicEvents().length === 0 ? (
            <div style={{ padding: "42px 22px", textAlign: "center", border: "1px solid rgba(201,181,138,.22)", borderRadius: "18px", background: "linear-gradient(145deg,#171717,#090909)", boxShadow: "0 18px 42px rgba(0,0,0,.28)" }}>
              <div style={{ color: "#FFFFFF", fontSize: "17px", letterSpacing: "2px" }}>AINDA NÃO HÁ EVENTOS</div>
              <p style={{ color: "#FFFFFF", fontSize: "12px", lineHeight: "1.8", margin: "14px auto 0", maxWidth: "400px" }}>Assim que um evento for aprovado, ele aparecerá aqui para você descobrir novas experiências.</p>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" }}>
              {getFilteredPublicEvents().map((event) => (
                <article key={event.id} style={{ border: "1px solid #282828", borderRadius: "18px", background: "linear-gradient(180deg,#171717,#090909)", padding: "12px", overflow: "hidden", boxShadow: "0 16px 34px rgba(0,0,0,.28)" }}>
                  <div style={{ color: "#c9b58a", fontSize: "9px", letterSpacing: "1.5px", marginBottom: "7px" }}>{new Date(event.starts_at).toLocaleString("pt-BR")}</div>
                  <h2 style={{ margin: 0, color: "#f4ead7", fontSize: "16px", fontWeight: 600, color: "#FFFFFF", lineHeight: 1.35 }}>{event.title}</h2>
                  {event.location && <div style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: ".8px", marginTop: "8px" }}>📍 {event.location}</div>}
                  {event.image_url && <img src={event.image_url} alt={`Imagem do evento ${event.title}`} style={{ width: "100%", height: "190px", objectFit: "cover", display: "block", marginTop: "10px", borderRadius: "12px", border: "1px solid rgba(255,255,255,.08)" }} />}
                  {event.description && (() => {
                    const description = String(event.description);
                    const isExpanded = expandedEventDescriptions.includes(event.id);
                    const previewLimit = 260;
                    const isLong = description.length > previewLimit;
                    const visibleDescription = isExpanded || !isLong ? description : `${description.slice(0, previewLimit).trimEnd()}…`;
                    return (
                      <div style={{ marginTop: "13px" }}>
                        <p style={{ color: "#FFFFFF", fontSize: "11px", lineHeight: "1.7", margin: 0, whiteSpace: "pre-line" }}>{visibleDescription}</p>
                        {isLong && <button type="button" onClick={() => setExpandedEventDescriptions((current) => current.includes(event.id) ? current.filter((id) => id !== event.id) : [...current, event.id])} style={{ marginTop: "9px", padding: 0, border: "none", background: "transparent", color: "#c9b58a", fontSize: "9px", fontWeight: 700, letterSpacing: "1.4px", cursor: "pointer" }}>{isExpanded ? "LER MENOS" : "LER MAIS"}</button>}
                      </div>
                    );
                  })()}
                  {event.destination_url && <a href={event.destination_url} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "44px", marginTop: "16px", border: "1px solid #c9b58a", borderRadius: "10px", color: "#f4ead7", textDecoration: "none", fontSize: "9px", letterSpacing: "1.5px" }}>VER EVENTO</a>}
                </article>
              ))}
            </div>
          )}
          </>
          ) : (
            <MoonGroups currentUserId={currentUserId} searchTerm={eventSearchTerm} onBack={() => { setEventsTab("eventos"); setMessage(""); loadPublicEvents(); }} />
          )}
        </section>
      )}

      {screen === "eventPublish" && (
        <section style={{ width: "100%", maxWidth: "700px", minHeight: "100vh", padding: "30px 20px 120px" }}>
          <button type="button" onClick={closeEventPublisher} style={{ border: "none", background: "transparent", color: "#c9b58a", fontSize: "9px", letterSpacing: "1.5px", cursor: "pointer", padding: "4px 0", marginBottom: "22px" }}>← VOLTAR PARA EVENTOS</button>

          <div style={{ marginBottom: "25px" }}>
            <div style={{ color: "#c9b58a", fontSize: "9px", letterSpacing: "2px" }}>MOON EVENTOS</div>
            <h1 style={{ color: "#f4ead7", fontSize: "28px", fontWeight: 500, margin: "8px 0 6px" }}>Divulgue seu evento.</h1>
            <p style={{ color: "#f4ead7", fontSize: "11px", lineHeight: "1.7", margin: 0 }}>Sua assinatura permite publicar eventos ilimitados. Cada publicação passa pela análise da equipe MOON.</p>
          </div>

          <form onSubmit={(event) => { event.preventDefault(); submitOrganizerEventUnlimited(); }} style={{ border: "1px solid #292929", borderRadius: "14px", padding: "20px", background: "#0b0b0b" }}>
            <div style={{ padding: "12px", marginBottom: "16px", border: "1px solid rgba(201,181,138,.24)", borderRadius: "9px", background: "rgba(201,181,138,.05)", color: "#c9b58a", fontSize: "10px", lineHeight: "1.6" }}>ASSINATURA ATIVA · Publique quantos eventos quiser. Cada evento será enviado para análise da equipe MOON.</div>
            {[
              ["title", "NOME DO EVENTO", "Ex.: Sunset MOON", "text"],
              ["location", "LOCAL", "Ex.: Centro, Florianópolis", "text"],
              ["starts_at", "INÍCIO", "", "datetime-local"],
              ["ends_at", "TÉRMINO", "", "datetime-local"],
              ["destination_url", "LINK DO EVENTO (OPCIONAL)", "https://...", "url"],
            ].map(([field, label, placeholder, type]) => (
              <label key={field} style={{ display: "block", marginTop: field === "title" ? 0 : "13px" }}>
                <div style={{ color: "#f4ead7", fontSize: "9px", letterSpacing: ".14em", marginBottom: "7px" }}>{label}</div>
                <input type={type} value={eventPublishForm[field]} placeholder={placeholder} onChange={(event) => setEventPublishForm((current) => ({ ...current, [field]: event.target.value }))} style={{ width: "100%", boxSizing: "border-box", minHeight: "44px", padding: "10px 12px", border: "1px solid #292929", borderRadius: "10px", background: "#080808", color: "#f4ead7", outline: "none", fontFamily: "inherit", fontSize: "11px" }} />
              </label>
            ))}
            <label style={{ display: "block", marginTop: "13px" }}>
              <div style={{ color: "#f4ead7", fontSize: "9px", letterSpacing: ".14em", marginBottom: "7px" }}>DESCRIÇÃO</div>
              <textarea value={eventPublishForm.description} onChange={(event) => setEventPublishForm((current) => ({ ...current, description: event.target.value }))} rows={7} maxLength={5000} placeholder="Descreva o evento..." style={{ width: "100%", boxSizing: "border-box", resize: "vertical", padding: "11px 12px", border: "1px solid #292929", borderRadius: "10px", background: "#080808", color: "#f4ead7", outline: "none", fontFamily: "inherit", fontSize: "11px", lineHeight: "1.6" }} />
            </label>
            <label style={{ display: "block", marginTop: "13px" }}>
              <div style={{ color: "#f4ead7", fontSize: "9px", letterSpacing: ".14em", marginBottom: "7px" }}>FOTO DO EVENTO</div>
              <input type="file" accept="image/*" onChange={(event) => setEventPublishImageFile(event.target.files?.[0] || null)} style={{ width: "100%", boxSizing: "border-box", padding: "10px 12px", border: "1px solid #292929", borderRadius: "10px", background: "#080808", color: "#f4ead7", fontSize: "10px" }} />
              {eventPublishImageFile && <div style={{ color: "#f4ead7", fontSize: "9px", marginTop: "6px" }}>Selecionada: {eventPublishImageFile.name}</div>}
            </label>
            {eventPublishStatus && <div style={{ marginTop: "15px", padding: "12px", border: "1px solid rgba(201,181,138,.24)", borderRadius: "9px", background: "rgba(201,181,138,.05)", color: "#c9b58a", fontSize: "10px", lineHeight: "1.5" }}>{eventPublishStatus}</div>}
            <button type="submit" disabled={eventPublishLoading} style={{ width: "100%", height: "50px", marginTop: "16px", border: "1px solid #c9b58a", borderRadius: "10px", background: "#c9b58a", color: "#080706", fontSize: "9px", fontWeight: 700, letterSpacing: "1.6px", cursor: eventPublishLoading ? "default" : "pointer", opacity: eventPublishLoading ? .6 : 1 }}>{eventPublishLoading ? "ENVIANDO..." : "ENVIAR PARA ANÁLISE"}</button>
            <div style={{ color: "#55514a", fontSize: "9px", lineHeight: "1.6", marginTop: "10px", textAlign: "center" }}>A equipe MOON confere os dados. A publicação ocorre após a aprovação.</div>
          </form>
        </section>
      )}

      {/* PERFIL */}

      {screen === 'inside' && moonStoryComposerOpen && (
        <div role="dialog" aria-modal="true" aria-label="Criar Story MOON" onClick={(event) => { if (event.target === event.currentTarget) { setMoonStoryComposerOpen(false); resetMoonStoryComposer(); } }} style={{ position: 'fixed', inset: 0, zIndex: 10050, display: 'flex', justifyContent: 'center', background: '#050505', color: '#f4ead7' }}>
          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', width: '100%', maxWidth: '560px', height: '100dvh', overflowY: 'auto', background: 'radial-gradient(ellipse at 50% 5%, rgba(201,181,138,.12), transparent 42%), #050505' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 18px 12px', flexShrink: 0 }}>
              <button type="button" aria-label="Fechar" onClick={() => { setMoonStoryComposerOpen(false); resetMoonStoryComposer(); }} style={{ width: '38px', height: '38px', border: 0, borderRadius: '50%', background: 'rgba(255,255,255,.07)', color: '#f4ead7', fontSize: '23px', cursor: 'pointer' }}>×</button>
              <div style={{ textAlign: 'center' }}><div style={{ color: '#d6bd80', fontSize: '10px', letterSpacing: '3px' }}>MOON</div><div style={{ color: '#f4ead7', fontSize: '9px', marginTop: '3px', letterSpacing: '1px' }}>NOVO STORY</div></div>
              <div style={{ width: '38px' }} />
            </div>

            <div style={{ position: 'relative', flex: '1 0 auto', minHeight: '280px', margin: '0 12px', borderRadius: '25px', overflow: 'hidden', background: moonStoryFile ? '#000' : 'radial-gradient(ellipse at 50% 42%, rgba(201,181,138,.14), transparent 48%), linear-gradient(160deg,#17150f,#080808 55%,#12100c)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {moonStoryFile ? (moonStoryFile.type.startsWith('video/') ? <video ref={moonStoryVideoRef} src={moonStoryPreviewUrl} controls playsInline onLoadedMetadata={(event) => { const duration = Number(event.currentTarget.duration) || 15; setMoonStoryVideoDuration(duration); setMoonStoryTrimStart(0); setMoonStoryTrimEnd(Math.min(15, duration)); }} style={{ width: '100%', height: '100%', maxHeight: '58dvh', objectFit: 'contain', background: '#000' }} /> : <img src={moonStoryPreviewUrl} alt="Prévia do Story" style={{ width: '100%', height: '100%', maxHeight: '58dvh', objectFit: 'contain', background: '#000' }} />) : moonStoryCameraStream ? <video ref={moonStoryCameraVideoRef} autoPlay muted playsInline style={{ width: '100%', height: '100%', minHeight: '280px', maxHeight: '68dvh', objectFit: 'cover', background: '#000' }} /> : moonStoryCameraError ? <div role="status" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '24px', textAlign: 'center', color: '#d8cdb8' }}><span style={{ fontSize: '12px', lineHeight: 1.6 }}>{moonStoryCameraError}</span><button type="button" onClick={startMoonStoryCamera} disabled={moonStoryCameraLoading} style={{ border: '1px solid rgba(214,189,128,.65)', borderRadius: '999px', padding: '10px 16px', background: 'rgba(201,181,138,.10)', color: '#e8d5a6', fontSize: '10px', letterSpacing: '.6px', cursor: moonStoryCameraLoading ? 'wait' : 'pointer' }}>{moonStoryCameraLoading ? 'ABRINDO…' : 'TENTAR NOVAMENTE'}</button></div> : <div aria-live="polite" style={{ width: '100%', height: '100%', minHeight: '280px', background: '#050505' }} /> }
              {moonStoryFile && moonStoryInteractionType !== 'none' ? <div
                onPointerDown={(event) => { if (event.target.closest('button,input,textarea')) return; event.currentTarget.setPointerCapture?.(event.pointerId); setMoonStoryExperienceDragging(true); }}
                onPointerMove={(event) => { if (!moonStoryExperienceDragging) return; const rect = event.currentTarget.parentElement.getBoundingClientRect(); setMoonStoryExperiencePosition({ x: Math.max(12, Math.min(88, ((event.clientX - rect.left) / rect.width) * 100)), y: Math.max(12, Math.min(88, ((event.clientY - rect.top) / rect.height) * 100)) }); }}
                onPointerUp={() => setMoonStoryExperienceDragging(false)} onPointerCancel={() => setMoonStoryExperienceDragging(false)}
                style={{ position: 'absolute', zIndex: 4, left: `${moonStoryExperiencePosition.x}%`, top: `${moonStoryExperiencePosition.y}%`, transform: 'translate(-50%, -50%)', width: 'min(82%, 300px)', padding: '12px 14px', borderRadius: '15px', border: '1px solid rgba(214,189,128,.8)', background: 'rgba(8,8,8,.88)', color: '#f4ead7', textAlign: 'center', boxShadow: '0 8px 28px rgba(0,0,0,.35)', cursor: moonStoryExperienceDragging ? 'grabbing' : 'grab', touchAction: 'none', userSelect: 'none' }}>
                <div style={{ fontSize: '8px', letterSpacing: '1.5px', color: '#d6bd80', marginBottom: '5px' }}>{MOON_STORY_EXPERIENCES[moonStoryInteractionType]?.label?.toUpperCase()}</div>
                <div style={{ fontSize: '12px', lineHeight: 1.4 }}>{moonStoryInteractionPrompt || 'Sua pergunta aparecerá aqui'}</div>
                {moonStoryInteractionType === 'desafio' && <div style={{ display: 'flex', gap: '6px', marginTop: '9px', justifyContent: 'center', flexWrap: 'wrap' }}>{moonStoryInteractionOptions.filter(Boolean).map((option, index) => <span key={index} style={{ border: '1px solid rgba(214,189,128,.5)', borderRadius: '999px', padding: '5px 9px', fontSize: '10px' }}>{option}</span>)}</div>}
                <div style={{ marginTop: '7px', color: '#b9ad97', fontSize: '8px' }}>Arraste para posicionar</div>
              </div> : null}
              {moonStoryFile ? <button type="button" aria-label="Trocar mídia" onClick={() => { if (moonStoryPreviewUrl) URL.revokeObjectURL(moonStoryPreviewUrl); setMoonStoryFile(null); setMoonStoryPreviewUrl(''); }} style={{ position: 'absolute', top: '12px', right: '12px', border: '1px solid rgba(255,255,255,.2)', borderRadius: '50%', width: '34px', height: '34px', background: 'rgba(0,0,0,.65)', color: '#fff', fontSize: '19px', cursor: 'pointer' }}>↺</button> : null}
            </div>

            {!moonStoryFile ? <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '34px', padding: '20px 16px 24px' }}>
              <label title="Abrir galeria de fotos e vídeos" aria-label="Abrir galeria" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '5px', minWidth: '58px', color: '#e0c98f', cursor: 'pointer' }}><span style={{ width: '48px', height: '48px', display: 'grid', placeItems: 'center', borderRadius: '15px', background: '#191713', border: '1px solid rgba(214,189,128,.55)', boxShadow: '0 5px 18px rgba(0,0,0,.25)' }}><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="15" height="15" rx="2.2"/><path d="M7 5V3.8A1.8 1.8 0 0 1 8.8 2h11.4A1.8 1.8 0 0 1 22 3.8v11.4a1.8 1.8 0 0 1-1.8 1.8H18"/><circle cx="8" cy="10" r="1.2"/><path d="m4 17 4.5-4 3 2.5 2-1.7 4.5 3.7"/></svg></span><span style={{ color: '#b9ad97', fontSize: '9px', letterSpacing: '.4px' }}>Galeria</span><input type="file" accept="image/*,video/*" onChange={(event) => { const file = event.target.files?.[0]; event.target.value = ''; handleMoonStoryFile(file); }} style={{ display: 'none' }} /></label>
              <button type="button" title="Toque para foto · Segure para vídeo" aria-label="Toque para tirar uma foto ou pressione e segure para gravar um vídeo" onPointerDown={handleMoonStoryCapturePointerDown} onPointerUp={handleMoonStoryCapturePointerUp} onPointerCancel={handleMoonStoryCapturePointerCancel} onLostPointerCapture={handleMoonStoryCapturePointerCancel} onContextMenu={(event) => event.preventDefault()} disabled={!moonStoryCameraStream} style={{ position: 'relative', width: '76px', height: '76px', display: 'grid', placeItems: 'center', borderRadius: '50%', border: moonStoryRecording ? '3px solid #e36c68' : '2px solid #d6bd80', background: moonStoryRecording ? 'rgba(227,108,104,.18)' : 'linear-gradient(145deg,#e9d6a2,#b99a5c)', boxShadow: moonStoryRecording ? '0 0 0 7px rgba(227,108,104,.13), 0 0 28px rgba(227,108,104,.22)' : '0 0 0 6px rgba(201,181,138,.09), 0 0 28px rgba(201,181,138,.12)', cursor: moonStoryCameraStream ? 'pointer' : 'not-allowed', opacity: moonStoryCameraStream ? 1 : .55, touchAction: 'none', userSelect: 'none' }}><span style={{ width: moonStoryRecording ? '30px' : '58px', height: moonStoryRecording ? '30px' : '58px', display: 'block', borderRadius: moonStoryRecording ? '8px' : '50%', border: moonStoryRecording ? '0' : '2px solid #18150f', background: moonStoryRecording ? '#e36c68' : '#d8c28e', transition: 'all .12s ease' }} />{moonStoryRecording ? <span style={{ position: 'absolute', top: '-27px', left: '50%', transform: 'translateX(-50%)', color: '#f2aaa5', fontSize: '10px', fontWeight: 700, whiteSpace: 'nowrap', letterSpacing: '.5px' }}>● {moonStoryRecordingSeconds.toFixed(1)}s / 15s</span> : null}</button>
            </div> : <div style={{ padding: '12px 18px 28px' }}>
              {moonStoryFile.type.startsWith('video/') ? <div style={{ padding: '13px 0 15px', borderBottom: '1px solid rgba(201,181,138,.12)', marginBottom: '14px' }}><div style={{ display: 'flex', justifyContent: 'space-between', color: '#d6bd80', fontSize: '11px', marginBottom: '9px' }}><span>AJUSTAR TRECHO</span><strong>{Math.max(1, Math.min(15, moonStoryTrimEnd - moonStoryTrimStart)).toFixed(0)}s / 15s</strong></div><label style={{ display: 'block', color: '#f4ead7', fontSize: '10px' }}>Início · {moonStoryTrimStart.toFixed(1)}s<input type="range" min="0" max={Math.max(0, moonStoryVideoDuration - 1)} step="0.1" value={moonStoryTrimStart} onChange={(event) => { const value = Number(event.target.value); setMoonStoryTrimStart(Math.min(value, Math.max(0, moonStoryTrimEnd - 1))); if (moonStoryVideoRef.current) moonStoryVideoRef.current.currentTime = value; }} style={{ display: 'block', width: '100%', accentColor: '#d6bd80', margin: '8px 0 12px' }} /></label><label style={{ display: 'block', color: '#f4ead7', fontSize: '10px' }}>Fim · {moonStoryTrimEnd.toFixed(1)}s<input type="range" min={Math.min(moonStoryVideoDuration, moonStoryTrimStart + 1)} max={Math.max(1, moonStoryVideoDuration)} step="0.1" value={moonStoryTrimEnd} onChange={(event) => setMoonStoryTrimEnd(Math.min(Number(event.target.value), moonStoryTrimStart + 15, moonStoryVideoDuration))} style={{ display: 'block', width: '100%', accentColor: '#d6bd80', marginTop: '8px' }} /></label></div> : null}

              <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '5px', marginBottom: '14px' }}>
                {[['all','Todos'],['connections','Conexões'],['private','Círculo privado']].map(([value,label]) => <button type="button" key={value} onClick={() => setMoonStoryAudience(value)} style={{ flex: '0 0 auto', border: moonStoryAudience === value ? '1px solid #d6bd80' : '1px solid #302b22', borderRadius: '999px', padding: '10px 14px', background: moonStoryAudience === value ? 'rgba(201,181,138,.13)' : 'rgba(255,255,255,.025)', color: moonStoryAudience === value ? '#e7d3a0' : '#a49b8d', fontSize: '11px', cursor: 'pointer', whiteSpace: 'nowrap' }}>{moonStoryAudience === value ? '✓ ' : ''}{label}</button>)}
              </div>
              {moonStoryAudience === 'private' ? <div style={{ padding: '13px', borderRadius: '15px', background: '#11100d', marginBottom: '14px' }}><div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '9px' }}><strong style={{ fontSize: '12px', fontWeight: 500 }}>Seu Círculo Privado</strong><span style={{ color: '#bda56e', fontSize: '10px' }}>{moonStoryPrivateIds.length} selecionados</span></div><div style={{ maxHeight: '125px', overflowY: 'auto' }}>{moonStoryConnections.length ? moonStoryConnections.map((person) => <label key={person.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 2px', color: '#c7c0b4', fontSize: '12px' }}><input type="checkbox" checked={moonStoryPrivateIds.includes(person.id)} onChange={(event) => setMoonStoryPrivateIds((current) => event.target.checked ? [...current, person.id] : current.filter((id) => id !== person.id))} style={{ accentColor: '#c9b58a' }} />{person.name || 'Perfil MOON'}</label>) : <div style={{ color: '#8e877b', fontSize: '11px', padding: '8px 0' }}>Nenhuma conexão encontrada para adicionar.</div>}</div></div> : null}

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}><span style={{ color: '#b9ad97', fontSize: '10px', letterSpacing: '1.2px' }}>EXPERIÊNCIA MOON</span><span style={{ color: '#6e665a', fontSize: '10px' }}>Opcional</span></div>
              <div style={{ display: 'flex', gap: '9px', overflowX: 'auto', paddingBottom: '8px', marginBottom: '9px' }}>{Object.entries(MOON_STORY_EXPERIENCES).map(([key, item]) => <button type="button" key={key} onClick={() => { setMoonStoryInteractionType(key); setMoonStoryInteractionPrompt(''); setMoonStoryInteractionOptions(['', '']); }} style={{ flex: '0 0 132px', textAlign: 'left', border: moonStoryInteractionType === key ? '1px solid #c9b58a' : '1px solid #2a261f', borderRadius: '14px', padding: '12px', background: moonStoryInteractionType === key ? 'linear-gradient(145deg,rgba(201,181,138,.14),rgba(201,181,138,.035))' : '#0d0d0c', color: moonStoryInteractionType === key ? '#e7d3a0' : '#aaa294', cursor: 'pointer' }}><div style={{ fontSize: '19px', marginBottom: '7px' }}>{key === 'none' ? '☾' : key === 'sintonia' ? '✧' : key === 'desafio' ? '◇' : '✉'}</div><strong style={{ display: 'block', fontSize: '11px', fontWeight: 500, marginBottom: '5px' }}>{item.label}</strong><span style={{ display: 'block', fontSize: '9px', lineHeight: 1.5, color: '#f4ead7' }}>{item.description}</span></button>)}</div>
              {moonStoryInteractionType !== 'none' ? <div style={{ padding: '12px 0 13px' }}><label style={{ display: 'block', color: '#b9ad97', fontSize: '10px', marginBottom: '7px' }}>{moonStoryInteractionType === 'bilhete' ? 'MENSAGEM-GUIA' : moonStoryInteractionType === 'sintonia' ? 'PERGUNTA DE SINTONIA' : 'DESAFIO PARA QUEM ASSISTIR'}</label><input value={moonStoryInteractionPrompt} onChange={(event) => setMoonStoryInteractionPrompt(event.target.value)} maxLength={180} placeholder={moonStoryInteractionType === 'bilhete' ? 'Que tipo de mensagem você quer receber?' : moonStoryInteractionType === 'sintonia' ? 'Ex.: Como seria um encontro perfeito?' : 'Ex.: Escolha uma ideia para nosso primeiro encontro'} style={{ width: '100%', boxSizing: 'border-box', border: 0, borderBottom: '1px solid #3a3327', padding: '10px 0', background: 'transparent', color: '#f4ead7', outline: 'none', font: 'inherit', fontSize: '12px' }} />{moonStoryInteractionType === 'desafio' ? <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '10px' }}>{moonStoryInteractionOptions.map((option, index) => <input key={index} value={option} onChange={(event) => setMoonStoryInteractionOptions((current) => current.map((item, itemIndex) => itemIndex === index ? event.target.value : item))} maxLength={70} placeholder={`Opção ${index + 1}`} style={{ minWidth: 0, boxSizing: 'border-box', border: 0, borderBottom: '1px solid #3a3327', padding: '9px 0', background: 'transparent', color: '#f4ead7', outline: 'none', font: 'inherit', fontSize: '11px' }} />)}</div> : null}</div> : null}

              <div style={{ margin: '3px 0 10px', border: '1px solid rgba(201,181,138,.22)', borderRadius: '15px', background: 'linear-gradient(135deg,rgba(201,181,138,.08),rgba(255,255,255,.015))', overflow: 'hidden' }}>
                <button type="button" onClick={() => setMoonStoryMusicOpen((open) => !open)} style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%', border: 0, padding: '13px', background: 'transparent', color: '#f4ead7', textAlign: 'left', cursor: 'pointer' }}>
                  {moonStorySelectedMusic?.images?.XS || moonStorySelectedMusic?.images?.default ? <img src={moonStorySelectedMusic.images.XS || moonStorySelectedMusic.images.default} alt="" style={{ width: '38px', height: '38px', objectFit: 'cover', borderRadius: '9px' }} /> : <span style={{ width: '38px', height: '38px', display: 'grid', placeItems: 'center', borderRadius: '9px', background: 'rgba(201,181,138,.13)', color: '#d6bd80', fontSize: '19px' }}>♫</span>}
                  <span style={{ flex: 1, minWidth: 0 }}><strong style={{ display: 'block', fontSize: '11px', fontWeight: 600 }}>{moonStorySelectedMusic?.title || 'Adicionar música'}</strong><span style={{ display: 'block', marginTop: '4px', color: '#f4ead7', fontSize: '10px' }}>{moonStorySelectedMusic ? (moonStorySelectedMusic.mainArtists || []).filter(Boolean).join(', ') || 'Artista não informado' : 'Biblioteca Epidemic Sound'}</span></span>
                  {moonStorySelectedMusic ? <span style={{ color: '#d6bd80', fontSize: '10px' }}>✓ Selecionada</span> : <span style={{ color: '#d6bd80', fontSize: '18px' }}>＋</span>}
                </button>
                {moonStoryMusicOpen ? <div style={{ padding: '0 12px 12px' }}>
                  <form onSubmit={(event) => { event.preventDefault(); searchMoonStoryMusic(); }} style={{ display: 'flex', gap: '7px', marginBottom: '10px' }}><input value={moonStoryMusicQuery} onChange={(event) => setMoonStoryMusicQuery(event.target.value)} maxLength={100} placeholder="Buscar música ou artista" style={{ flex: 1, minWidth: 0, boxSizing: 'border-box', border: '1px solid #393126', borderRadius: '10px', padding: '11px', background: '#0b0b0a', color: '#f4ead7', outline: 'none', font: 'inherit', fontSize: '11px' }} /><button type="submit" disabled={moonStoryMusicLoading} style={{ border: 0, borderRadius: '10px', padding: '0 14px', background: '#d6bd80', color: '#111', fontSize: '11px', fontWeight: 700, cursor: moonStoryMusicLoading ? 'wait' : 'pointer' }}>{moonStoryMusicLoading ? '…' : 'Buscar'}</button></form>
                  {moonStoryMusicError ? <div role="status" style={{ color: '#d7b8a9', fontSize: '10px', lineHeight: 1.5, margin: '7px 0' }}>{moonStoryMusicError}</div> : null}
                  <div style={{ maxHeight: '245px', overflowY: 'auto' }}>{moonStoryMusicResults.map((track) => { const selected = moonStorySelectedMusic?.id === track.id; return <button key={track.id} type="button" onClick={() => { setMoonStorySelectedMusic(track); setMoonStoryMusicOpen(false); setMoonStoryMusicError(''); }} style={{ display: 'flex', alignItems: 'center', gap: '9px', width: '100%', padding: '9px 2px', border: 0, borderBottom: '1px solid rgba(201,181,138,.10)', background: selected ? 'rgba(201,181,138,.09)' : 'transparent', color: '#f4ead7', textAlign: 'left', cursor: 'pointer' }}>{track.images?.XS || track.images?.default ? <img src={track.images.XS || track.images.default} alt="" loading="lazy" style={{ width: '42px', height: '42px', borderRadius: '8px', objectFit: 'cover', flexShrink: 0 }} /> : <span style={{ width: '42px', height: '42px', borderRadius: '8px', display: 'grid', placeItems: 'center', background: '#171511', color: '#d6bd80' }}>♫</span>}<span style={{ flex: 1, minWidth: 0 }}><strong style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: '11px' }}>{track.title || 'Faixa sem título'}</strong><span style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginTop: '4px', color: '#f4ead7', fontSize: '10px' }}>{(track.mainArtists || []).filter(Boolean).join(', ') || 'Artista não informado'} · {track.length ? `${Math.floor(track.length / 60)}:${String(track.length % 60).padStart(2, '0')}` : 'Duração indisponível'}</span></span><span style={{ color: selected ? '#d6bd80' : '#8f8779', fontSize: '12px' }}>{selected ? '✓' : '＋'}</span></button>; })}</div>
                  {moonStorySelectedMusic ? <button type="button" onClick={() => setMoonStorySelectedMusic(null)} style={{ marginTop: '9px', border: 0, background: 'transparent', color: '#c7a7a0', fontSize: '10px', cursor: 'pointer' }}>Remover música selecionada</button> : null}
                  <div style={{ color: '#756e62', fontSize: '9px', lineHeight: 1.5, marginTop: '9px' }}>Seleção de catálogo em fase de protótipo. A publicação com música depende da confirmação da licença comercial.</div>
                </div> : null}
              </div>
              <button type="button" onClick={() => setMoonStoryCaptionOpen((open) => !open)} style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%', border: 0, padding: '11px 0', background: 'transparent', color: '#f4ead7', textAlign: 'left', fontSize: '11px', cursor: 'pointer' }}><span style={{ color: '#d6bd80', fontSize: '16px' }}>Aa</span>{moonStoryCaptionOpen ? 'Ocultar texto' : (moonStoryCaption ? 'Editar texto do Story' : 'Adicionar texto ao Story')}<span style={{ marginLeft: 'auto' }}>{moonStoryCaptionOpen ? '⌃' : '⌄'}</span></button>
              {moonStoryCaptionOpen ? <textarea value={moonStoryCaption} onChange={(event) => setMoonStoryCaption(event.target.value)} maxLength={500} rows={2} placeholder="Escreva algo para acompanhar seu momento..." style={{ width: '100%', boxSizing: 'border-box', resize: 'vertical', border: 0, borderBottom: '1px solid #3a3327', padding: '10px 0', background: 'transparent', color: '#f4ead7', outline: 'none', font: 'inherit', fontSize: '12px', marginBottom: '12px' }} /> : null}
              {moonStoryFeedback ? <div role="status" style={{ color: '#e2b7a8', fontSize: '11px', lineHeight: 1.5, margin: '7px 0 10px' }}>{moonStoryFeedback}</div> : null}
              <button type="button" disabled={!moonStoryFile || moonStoryPublishing} onClick={publishMoonStory} style={{ position: 'sticky', bottom: 0, width: '100%', border: 0, borderRadius: '999px', padding: '15px', marginTop: '5px', background: '#d6bd80', color: '#111', fontSize: '11px', fontWeight: 700, letterSpacing: '.7px', cursor: moonStoryPublishing ? 'wait' : 'pointer', opacity: moonStoryPublishing ? .65 : 1, boxShadow: '0 8px 30px rgba(0,0,0,.45)' }}>{moonStoryPublishing ? 'PUBLICANDO...' : 'Compartilhar Story  ↗'}</button>
            </div>}
          </div>
        </div>
      )}

      {screen === 'inside' && moonStoryViewer && (
        <div role="dialog" aria-modal="true" aria-label="Visualizador de Story" onClick={(event) => { if (event.target === event.currentTarget) { setMoonStoryViewer(null); setMoonStoryViewerPaused(false); setMoonStoryInteractionActive(false); setMoonStoryProgress(0); setMoonStoryMenuOpen(false); setMoonStoryFeedback(''); } }} style={{ position: 'fixed', inset: 0, zIndex: 10060, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '10px', background: 'rgba(0,0,0,.94)' }}>
          <div onClick={() => toggleMoonStoryPlayback()} style={{ position: 'relative', width: 'min(440px, 100%)', height: 'min(88vh, 820px)', overflow: 'hidden', border: '1px solid rgba(201,181,138,.32)', borderRadius: '18px', background: '#080808', boxShadow: '0 0 60px rgba(201,181,138,.07)', cursor: 'pointer' }}>
            {moonStoryViewer.media_type === 'video' ? <video ref={moonStoryVideoRef} src={moonStoryViewer.media_url} autoPlay={!moonStoryViewerPaused} playsInline onLoadedMetadata={(event) => { const video = event.currentTarget; video.currentTime = Number(moonStoryViewer.trim_start || 0); if (moonStoryViewerPaused) video.pause(); else video.play().catch(() => {}); }} onTimeUpdate={(event) => { const video = event.currentTarget; const start = Number(moonStoryViewer.trim_start || 0); const end = Number(moonStoryViewer.trim_end || moonStoryViewer.duration_seconds || video.duration || 15); const duration = Math.max(1, end - start); setMoonStoryProgress(Math.min(100, Math.max(0, ((video.currentTime - start) / duration) * 100))); if (end > start && video.currentTime >= end) { video.pause(); moveMoonStory(1); } }} onClick={(event) => toggleMoonStoryPlayback(event)} style={{ width: '100%', height: '100%', objectFit: 'contain', background: '#050505' }} /> : <img src={moonStoryViewer.media_url} alt="Conexão" {...protectedMediaProps} onClick={(event) => toggleMoonStoryPlayback(event)} style={{ width: '100%', height: '100%', objectFit: 'contain', background: '#050505' }} />}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: '13px 12px 18px', background: 'linear-gradient(rgba(0,0,0,.78), transparent)', pointerEvents: 'none' }}><div style={{ position: 'relative', height: '16px', marginBottom: '8px', display: 'flex', alignItems: 'center', pointerEvents: 'auto' }}><div style={{ position: 'absolute', left: 0, right: 0, height: '3px', borderRadius: '99px', background: 'rgba(255,255,255,.28)', overflow: 'hidden' }}><div style={{ width: `${moonStoryViewer.media_type === 'video' ? (Number(moonStoryViewer.duration_seconds) > 0 ? Math.min(100, Math.max(0, (((moonStoryVideoRef.current?.currentTime || Number(moonStoryViewer.trim_start) || 0) - Number(moonStoryViewer.trim_start || 0)) / Math.max(1, Number(moonStoryViewer.trim_end || moonStoryViewer.duration_seconds) - Number(moonStoryViewer.trim_start || 0))) * 100)) : moonStoryProgress) : moonStoryProgress}%`, height: '100%', borderRadius: '99px', background: 'linear-gradient(90deg, #c9b58a, #fff0c7)', boxShadow: '0 0 10px rgba(230,211,167,.35)' }} /></div><input aria-label="Avançar ou voltar no Story" type="range" min="0" max="100" step="0.5" value={moonStoryProgress} onPointerDown={(event) => event.stopPropagation()} onClick={(event) => event.stopPropagation()} onChange={(event) => seekMoonStory(event.target.value)} style={{ position: 'relative', width: '100%', height: '16px', margin: 0, appearance: 'none', WebkitAppearance: 'none', background: 'transparent', cursor: 'ew-resize', accentColor: '#e6d3a7' }} /><style>{`input[aria-label="Avançar ou voltar no Story"]::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 11px; height: 11px; border-radius: 50%; background: #f7e9c5; border: 2px solid #17130d; box-shadow: 0 0 0 2px rgba(230,211,167,.25), 0 0 10px rgba(230,211,167,.5); } input[aria-label="Avançar ou voltar no Story"]::-moz-range-thumb { width: 9px; height: 9px; border-radius: 50%; background: #f7e9c5; border: 2px solid #17130d; box-shadow: 0 0 0 2px rgba(230,211,167,.25); }`}</style></div><div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}><button type="button" aria-label={`Abrir perfil de ${moonStoryViewer.author?.name || 'usuário'}`} onClick={(event) => { event.stopPropagation(); const author = moonStoryViewer.author || { id: moonStoryViewer.user_id, name: 'Perfil MOON' }; setMoonStoryViewer(null); setMoonStoryViewerPaused(false); setMoonStoryInteractionActive(false); setMoonStoryMenuOpen(false); openProfileDetails({ ...author, id: moonStoryViewer.user_id, photoUrl: moonStoryViewer.authorPhoto || author.photoUrl || '' }); }} style={{ width: '36px', height: '36px', flexShrink: 0, borderRadius: '50%', overflow: 'hidden', display: 'grid', placeItems: 'center', padding: 0, border: '1px solid rgba(230,211,167,.8)', background: 'linear-gradient(135deg,#c9b58a,#403522)', color: '#f8edcf', cursor: 'pointer', pointerEvents: 'auto', boxShadow: '0 0 0 3px rgba(201,181,138,.14)' }}>{moonStoryViewer.authorPhoto ? <img src={moonStoryViewer.authorPhoto} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : (moonStoryViewer.author?.name || 'M').slice(0, 1)}</button><button type="button" onClick={(event) => { event.stopPropagation(); const author = moonStoryViewer.author || { id: moonStoryViewer.user_id, name: 'Perfil MOON' }; setMoonStoryViewer(null); setMoonStoryViewerPaused(false); setMoonStoryInteractionActive(false); setMoonStoryMenuOpen(false); openProfileDetails({ ...author, id: moonStoryViewer.user_id, photoUrl: moonStoryViewer.authorPhoto || author.photoUrl || '' }); }} style={{ flex: 1, minWidth: 0, padding: 0, border: 0, background: 'transparent', textAlign: 'left', cursor: 'pointer', pointerEvents: 'auto' }}><strong style={{ display: 'block', color: '#fff', fontSize: '12px' }}>{moonStoryViewer.author?.name || 'Perfil MOON'}</strong><span style={{ color: '#d0c8ba', fontSize: '9px' }}>Ver perfil · {getMoonStoryExpiryLabel(moonStoryViewer)}</span></button>{moonStoryViewer.user_id === currentUserId ? <div style={{ position: 'relative', pointerEvents: 'auto' }}><button type="button" aria-label="Opções da Conexão" onClick={(event) => { event.stopPropagation(); setMoonStoryMenuOpen((open) => !open); }} style={{ border: '1px solid rgba(255,255,255,.28)', borderRadius: '50%', width: '31px', height: '31px', background: 'rgba(0,0,0,.45)', color: '#fff', fontSize: '18px', cursor: 'pointer' }}>•••</button>{moonStoryMenuOpen ? <div onClick={(event) => event.stopPropagation()} style={{ position: 'absolute', top: '38px', right: 0, minWidth: '150px', padding: '5px', borderRadius: '12px', background: '#171511', border: '1px solid rgba(201,181,138,.25)', boxShadow: '0 10px 30px rgba(0,0,0,.4)' }}><button type="button" onClick={() => deleteMoonStory(moonStoryViewer)} style={{ width: '100%', border: 0, borderRadius: '8px', padding: '11px 12px', background: 'transparent', color: '#f0b4a8', textAlign: 'left', fontSize: '12px', cursor: 'pointer' }}>Apagar Conexão</button></div> : null}</div> : null}<button type="button" aria-label="Fechar Conexão" onClick={(event) => { event.stopPropagation(); setMoonStoryViewer(null); setMoonStoryViewerPaused(false); setMoonStoryMenuOpen(false); setMoonStoryFeedback(''); }} style={{ pointerEvents: 'auto', border: '1px solid rgba(255,255,255,.28)', borderRadius: '50%', width: '31px', height: '31px', background: 'rgba(0,0,0,.45)', color: '#fff', fontSize: '18px', cursor: 'pointer' }}>×</button></div></div>
            <button type="button" aria-label="Story anterior" onClick={(event) => { event.stopPropagation(); moveMoonStory(-1); }} style={{ position: 'absolute', top: '42%', left: '5px', zIndex: 2, width: '30px', height: '48px', border: 0, borderRadius: '8px', background: 'rgba(0,0,0,.25)', color: 'rgba(255,255,255,.72)', fontSize: '24px', cursor: 'pointer' }}>‹</button>
            <button type="button" aria-label="Próximo Story" onClick={(event) => { event.stopPropagation(); moveMoonStory(1); }} style={{ position: 'absolute', top: '42%', right: '5px', zIndex: 2, width: '30px', height: '48px', border: 0, borderRadius: '8px', background: 'rgba(0,0,0,.25)', color: 'rgba(255,255,255,.72)', fontSize: '24px', cursor: 'pointer' }}>›</button>
            {moonStoryViewerPaused ? <div style={{ position: 'absolute', top: '44%', left: '0', right: '0', textAlign: 'center', pointerEvents: 'none', color: '#fff', textShadow: '0 2px 12px #000' }}><span style={{ fontSize: '38px' }}>Ⅱ</span><div style={{ fontSize: '9px', letterSpacing: '2px', marginTop: '5px' }}>PAUSADO · TOQUE PARA CONTINUAR</div></div> : null}
            {moonStoryViewer.caption ? <div style={{ position: 'absolute', left: '14px', right: '14px', bottom: '190px', color: '#fff', fontSize: '13px', textShadow: '0 2px 10px #000', pointerEvents: 'none' }}>{moonStoryViewer.caption}</div> : null}
            {moonStoryViewer.music_title ? <div style={{ position: 'absolute', left: '14px', right: '14px', bottom: moonStoryViewer.caption ? '224px' : '190px', display: 'flex', alignItems: 'center', gap: '8px', maxWidth: 'calc(100% - 28px)', padding: '8px 11px', borderRadius: '12px', background: 'rgba(0,0,0,.62)', border: '1px solid rgba(214,189,128,.35)', color: '#f4ead7', pointerEvents: 'none', backdropFilter: 'blur(8px)' }}>{moonStoryViewer.music_cover_url ? <img src={moonStoryViewer.music_cover_url} alt="" style={{ width: '30px', height: '30px', borderRadius: '6px', objectFit: 'cover' }} /> : <span style={{ color: '#d6bd80' }}>♫</span>}<span style={{ minWidth: 0 }}><strong style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: '10px' }}>{moonStoryViewer.music_title}</strong><span style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginTop: '3px', color: '#f4ead7', fontSize: '9px' }}>{moonStoryViewer.music_artist || 'Epidemic Sound'}</span></span></div> : null}
            {moonStoryViewer.interaction_type && moonStoryViewer.interaction_type !== 'none' && moonStoryViewer.user_id !== currentUserId ? <div onClick={(event) => { event.stopPropagation(); if (!moonStoryInteractionActive) { setMoonStoryInteractionActive(true); const video = moonStoryVideoRef.current; if (video) video.pause(); } }} onFocusCapture={() => { setMoonStoryInteractionActive(true); const video = moonStoryVideoRef.current; if (video) video.pause(); }} style={{ position: 'absolute', left: `${Math.max(12, Math.min(88, Number(moonStoryViewer.interaction_config?.position?.x ?? 50)))}%`, top: `${Math.max(12, Math.min(76, Number(moonStoryViewer.interaction_config?.position?.y ?? 50)))}%`, transform: 'translate(-50%, -50%)', width: 'min(82%, 310px)', padding: '13px', borderRadius: '15px', border: '1px solid rgba(214,189,128,.75)', background: 'rgba(8,8,8,.91)', color: '#f4ead7', textAlign: 'center', boxShadow: '0 8px 28px rgba(0,0,0,.35)', zIndex: 3 }}>
              <div style={{ color: '#d6bd80', fontSize: '8px', letterSpacing: '1.4px', marginBottom: '6px' }}>{MOON_STORY_EXPERIENCES[moonStoryViewer.interaction_type]?.label?.toUpperCase()}</div>
              <div style={{ fontSize: '12px', lineHeight: 1.4, marginBottom: '9px' }}>{moonStoryViewer.interaction_config?.prompt}</div>
              {moonStoryViewer.interaction_type === 'desafio' ? <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '8px' }}>{(moonStoryViewer.interaction_config?.options || []).map((option, index) => <button key={index} type="button" onClick={() => { setMoonStoryChoice(option); setMoonStoryInteractionActive(true); const video = moonStoryVideoRef.current; if (video) video.pause(); }} style={{ border: moonStoryChoice === option ? '1px solid #d6bd80' : '1px solid #5c513b', borderRadius: '999px', padding: '7px 10px', background: moonStoryChoice === option ? 'rgba(214,189,128,.2)' : 'transparent', color: '#f4ead7', fontSize: '10px' }}>{option}</button>)}</div> : null}
              {moonStoryViewer.interaction_type === 'bilhete' || moonStoryViewer.interaction_type === 'sintonia' ? <input value={moonStoryResponse} onChange={(event) => setMoonStoryResponse(event.target.value)} maxLength={300} placeholder={moonStoryViewer.interaction_type === 'bilhete' ? 'Escreva seu bilhete' : 'Sua resposta'} style={{ width: '100%', boxSizing: 'border-box', border: '1px solid #51452f', borderRadius: '9px', padding: '9px 10px', background: '#111', color: '#f4ead7', outline: 'none', fontSize: '11px', marginBottom: '8px' }} /> : null}
              <button type="button" disabled={moonStoryInteractionSending} onClick={submitMoonStoryInteraction} style={{ width: '100%', border: 0, borderRadius: '999px', padding: '9px 12px', background: '#d6bd80', color: '#111', fontSize: '10px', fontWeight: 700, cursor: moonStoryInteractionSending ? 'wait' : 'pointer', opacity: moonStoryInteractionSending ? .6 : 1 }}>{moonStoryInteractionSending ? 'ENVIANDO...' : 'RESPONDER'}</button>
            </div> : null}
            {moonStoryViewer.user_id !== currentUserId ? <div onClick={(event) => event.stopPropagation()} style={{ position: 'absolute', left: '10px', right: '10px', bottom: '10px' , display: 'flex', alignItems: 'center', gap: '8px', padding: '9px', border: '1px solid rgba(201,181,138,.34)', borderRadius: '18px', background: 'rgba(8,8,8,.92)', backdropFilter: 'blur(8px)' }}>
              <button type="button" aria-label="Responder" onClick={async () => { const story = moonStoryViewer; const author = story.author || { id: story.user_id, name: 'Perfil MOON' }; const caption = story.caption ? `“${story.caption.slice(0, 90)}”` : 'a uma publicação'; setChatSourceStoryId(story.id); await handleChat(author, 'inside'); setChatText(''); setMoonStoryViewer(null); }} style={{ flex: 1, minWidth: 0, textAlign: 'left', border: '1px solid #393126', borderRadius: '999px', padding: '11px 14px', background: '#111', color: '#c9c1b5', fontSize: '12px', cursor: 'pointer' }}>Responder</button>
              <button type="button" aria-label={moonStoryLikedIds.includes(moonStoryViewer.id) ? 'Descurtir publicação' : 'Curtir publicação'} disabled={moonStoryLikeBusy} onClick={async () => { const story = moonStoryViewer; if (!story?.id || !currentUserId || moonStoryLikeBusy) return; setMoonStoryLikeBusy(true); try { if (moonStoryLikedIds.includes(story.id)) { const { error } = await supabase.from('moon_story_likes').delete().eq('story_id', story.id).eq('user_id', currentUserId); if (error) throw error; setMoonStoryLikedIds(ids => ids.filter(id => id !== story.id)); } else { const { error } = await supabase.from('moon_story_likes').insert({ story_id: story.id, user_id: currentUserId }); if (error && !String(error.code || '').includes('23505')) throw error; setMoonStoryLikedIds(ids => ids.includes(story.id) ? ids : [...ids, story.id]); } } catch (error) { setMoonStoryFeedback(error?.message || 'Não foi possível registrar a curtida.'); } finally { setMoonStoryLikeBusy(false); } }} style={{ flex: '0 0 42px', width: '42px', height: '42px', border: '1px solid rgba(230,166,188,.38)', borderRadius: '50%', background: moonStoryLikedIds.includes(moonStoryViewer.id) ? 'rgba(230,166,188,.24)' : 'rgba(230,166,188,.10)', color: '#e6a6bc', fontSize: '21px', cursor: moonStoryLikeBusy ? 'wait' : 'pointer' }}>{moonStoryLikedIds.includes(moonStoryViewer.id) ? '♥' : '♡'}</button>
            </div> : <div style={{ position: 'absolute', left: '12px', right: '12px', bottom: '14px', borderRadius: '10px', padding: '10px', background: 'rgba(0,0,0,.65)', color: '#d8d0c3', fontSize: '10px', textAlign: 'center' }}>Sua Conexão está no ar.</div>}
          </div>
        </div>
      )}

      {screen === "profile" && (
        <section
          style={{
            width: "100%",
            maxWidth: "700px",
            minHeight: "100vh",
            padding: "30px 20px 50px",
          }}
        >
          {!profileEditMode ? (
            <>
              <div style={{ textAlign: "center", marginBottom: "28px" }}>
                <div className="moon-logo">MOON</div>
                <p className="moon-tagline">FIND YOUR NIGHT.</p>
              </div>

              {showAccountWelcomePanel && (
                <div style={{ width: "100%", maxWidth: "680px", boxSizing: "border-box", margin: "0 auto 22px", padding: "20px", border: "1px solid rgba(201,181,138,.42)", borderRadius: "20px", background: "linear-gradient(145deg, rgba(201,181,138,.10), rgba(12,12,12,.96))" }}>
                  <div style={{ color: "#c9b58a", fontSize: "9px", letterSpacing: "2px", marginBottom: "8px" }}>BEM-VINDO À MOON</div>
                  <h3 style={{ color: "#f4ead7", fontSize: "17px", fontWeight: 500, margin: "0 0 7px" }}>Deixe a MOON sempre por perto.</h3>
                  <p style={{ color: "#f4ead7", fontSize: "11px", lineHeight: 1.65, margin: "0 0 15px" }}>Ative as notificações para não perder mensagens e conexões. Adicione também a MOON à tela inicial para acessar mais rápido.</p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "9px" }}>
                    <button type="button" onClick={toggleSiteNotifications} style={{ minHeight: "44px", padding: "8px 10px", border: "1px solid #c9b58a", borderRadius: "999px", background: siteNotificationsEnabled ? "rgba(201,181,138,.10)" : "#c9b58a", color: siteNotificationsEnabled ? "#c9b58a" : "#090909", fontSize: "9px", fontWeight: 700, letterSpacing: ".6px", cursor: "pointer" }}>{siteNotificationsEnabled ? "NOTIFICAÇÕES ATIVAS" : "ATIVAR NOTIFICAÇÕES"}</button>
                    <button type="button" onClick={handleInstallMoon} style={{ minHeight: "44px", padding: "8px 10px", border: "1px solid rgba(201,181,138,.65)", borderRadius: "999px", background: "rgba(201,181,138,.06)", color: "#c9b58a", fontSize: "9px", fontWeight: 700, letterSpacing: ".6px", cursor: "pointer" }}>ADICIONAR À TELA INICIAL</button>
                  </div>
                  <button type="button" onClick={() => setShowAccountWelcomePanel(false)} style={{ display: "block", margin: "12px auto 0", padding: "5px 12px", border: 0, background: "transparent", color: "#f4ead7", fontSize: "9px", letterSpacing: "1px", cursor: "pointer" }}>FAZER ISSO DEPOIS</button>
                </div>
              )}

              {(() => {
                const primaryPhoto = photos.find((photo) => photo.is_primary) || photos[0];
                const displayName = profileDisplayName || "Seu nome";
                const postCount = ownProfilePosts.length;
                const profileStats = [
                  { label: "publicações", value: postCount, action: null },
                  { label: "seguidores", value: followCounts[currentUserId]?.followers ?? 0, action: () => openFollowList({ id: currentUserId, name: displayName }, "followers") },
                  { label: "seguindo", value: followCounts[currentUserId]?.following ?? 0, action: () => openFollowList({ id: currentUserId, name: displayName }, "following") },
                ];
                return (
                  <>
                  {ownProfileAvatarExpanded && primaryPhoto?.publicUrl && (
                    <div role="dialog" aria-modal="true" aria-label="Foto de perfil ampliada" onClick={() => setOwnProfileAvatarExpanded(false)} style={{ position: "fixed", inset: 0, zIndex: 5100, display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", background: "rgba(0,0,0,.9)", backdropFilter: "blur(10px)" }}>
                      <button type="button" onClick={() => setOwnProfileAvatarExpanded(false)} aria-label="Fechar foto ampliada" style={{ position: "absolute", top: "22px", right: "22px", width: "42px", height: "42px", border: "1px solid #51452f", borderRadius: "50%", background: "#111", color: "#f4ead7", fontSize: "24px", cursor: "pointer" }}>×</button>
                      <img src={primaryPhoto.publicUrl} alt={displayName} onClick={(event) => event.stopPropagation()} style={{ width: "min(82vw, 520px)", height: "min(82vw, 520px)", maxHeight: "75vh", maxWidth: "75vh", objectFit: "cover", borderRadius: "50%", border: "2px solid #c9b58a", boxShadow: "0 0 60px rgba(201,181,138,.15)" }} />
                    </div>
                  )}
                  <div style={{ width: "100%", maxWidth: "680px", margin: "0 auto", color: "#f4ead7" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", marginBottom: "20px" }}>
                      <div style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "1.8px", fontWeight: 600 }}>SEU UNIVERSO NA MOON</div>
                      <button type="button" onClick={() => { setScreen("settings"); setMessage(""); }} aria-label="Configurações" style={{ width: "42px", height: "42px", border: "1px solid #29251f", borderRadius: "13px", background: "#11100e", color: "#c9b58a", fontSize: "20px", cursor: "pointer" }}>⚙</button>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "minmax(92px, 132px) 1fr", alignItems: "center", gap: "clamp(14px, 4vw, 30px)" }}>
                      <div style={{ width: "100%", aspectRatio: "1", padding: "3px", borderRadius: "50%", background: "linear-gradient(135deg, #f1d9a0, #8d7040 55%, #29231a)", boxSizing: "border-box" }}>
                        <div style={{ width: "100%", height: "100%", borderRadius: "50%", padding: "3px", background: "#080808", boxSizing: "border-box" }}>
                          <button type="button" onClick={() => { setProfileOnboarding(false); setProfileEditMode(true); setMessage(""); }} aria-label="Editar foto e perfil" style={{ display: "block", width: "100%", height: "100%", padding: 0, border: 0, borderRadius: "50%", overflow: "hidden", background: "#17140f", cursor: "pointer" }}>
                            {primaryPhoto?.publicUrl
                              ? <img src={primaryPhoto.publicUrl} alt={displayName} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} />
                              : <div style={{ width: "100%", height: "100%", display: "grid", placeItems: "center", background: "#17140f", color: "#c9b58a", fontSize: "24px", letterSpacing: "2px" }}>{displayName.slice(0, 1).toUpperCase()}</div>}
                          </button>
                        </div>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "4px" }}>
                        {profileStats.map((stat) => <button key={stat.label} type="button" onClick={stat.action || undefined} style={{ minWidth: 0, padding: "8px 2px", border: 0, background: "transparent", color: "#f4ead7", cursor: stat.action ? "pointer" : "default" }}>
                          <strong style={{ display: "block", fontSize: "clamp(17px, 4vw, 23px)", fontWeight: 600, lineHeight: 1.3 }}>{stat.value}</strong>
                          <span style={{ display: "block", color: "#f4ead7", fontSize: "clamp(8px, 2vw, 10px)", marginTop: "4px" }}>{stat.label}</span>
                        </button>)}
                      </div>
                    </div>

                    <div style={{ marginTop: "10px", display: "grid", gridTemplateColumns: "minmax(92px, 132px) 1fr", alignItems: "start", gap: "clamp(14px, 4vw, 30px)" }}>
                      <div style={{ minWidth: 0, textAlign: "center" }}>
                        <div style={{ color: "#f4ead7", fontSize: "14px", fontWeight: 700, lineHeight: 1.45, overflowWrap: "anywhere" }}>{displayName}{profileBirthDate ? `, ${calculateAge(profileBirthDate)}` : ""}</div>
                      </div>
                      <div style={{ minWidth: 0, paddingTop: "1px" }}>
                        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px 9px", color: "#d2cabe", fontSize: "11px", lineHeight: 1.6 }}>
                          {profileForm.profession && <span style={{ color: "#c9b58a", fontWeight: 600 }}>{profileForm.profession}</span>}
                          {profileForm.city && <><span style={{ color: "#f4ead7" }}>•</span><span>{profileForm.city}</span></>}
                          {profileForm.education && <><span style={{ color: "#f4ead7" }}>•</span><span>{profileForm.education}</span></>}
                          {!profileForm.profession && !profileForm.city && !profileForm.education && <span style={{ color: "#f4ead7" }}>Adicione suas principais informações ao perfil.</span>}
                        </div>
                        {profileForm.bio
                          ? <p style={{ margin: "8px 0 0", color: "#d2cabe", fontSize: "13px", lineHeight: 1.65, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{profileForm.bio}</p>
                          : <button type="button" onClick={() => { setProfileOnboarding(false); setProfileEditMode(true); setMessage(""); }} style={{ display: "block", padding: 0, marginTop: "8px", border: 0, background: "transparent", color: "#f4ead7", fontSize: "12px", lineHeight: 1.6, textAlign: "left", cursor: "pointer" }}>Adicione uma bio e conte um pouco sobre você.</button>}
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "9px", marginTop: "18px" }}>
                      <button type="button" onClick={() => { setProfileOnboarding(false); setProfileEditMode(true); setMessage(""); }} style={{ height: "42px", border: "1px solid #c9b58a", borderRadius: "10px", background: "#c9b58a", color: "#0a0907", fontSize: "11px", fontWeight: 750, cursor: "pointer" }}>Editar perfil</button>
                      <button type="button" onClick={() => { setScreen("inside"); setMessage(""); }} style={{ height: "42px", border: "1px solid #353027", borderRadius: "10px", background: "#15130f", color: "#e7d7b4", fontSize: "11px", fontWeight: 600, cursor: "pointer" }}>Descobrir pessoas</button>
                    </div>

                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "clamp(8px, 3vw, 18px)", padding: "23px 0 19px", borderBottom: "1px solid #25221c" }}>
                      <button type="button" onClick={() => { setProfileOnboarding(false); setProfileEditMode(true); setMessage(""); }} style={{ flex: "1 1 0", minWidth: 0, display: "grid", justifyItems: "center", gap: "7px", border: 0, padding: 0, background: "transparent", color: "#c9b58a", cursor: "pointer" }}>
                        <span style={{ width: "62px", height: "62px", padding: "2px", display: "grid", placeItems: "center", border: "1px solid rgba(201,181,138,.78)", borderRadius: "50%", background: "rgba(201,181,138,.06)", boxSizing: "border-box", overflow: "hidden" }}>
                          {primaryPhoto?.publicUrl ? <img src={primaryPhoto.publicUrl} alt={displayName} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} /> : <span style={{ color: "#c9b58a", fontSize: "22px" }}>{displayName.slice(0, 1).toUpperCase()}</span>}
                        </span>
                        <span style={{ color: "#f4ead7", fontSize: "9px", whiteSpace: "nowrap" }}>Editar perfil</span>
                      </button>
                      <button type="button" onClick={() => { setScreen("myBoosts"); setMessage(""); }} style={{ flex: "1 1 0", minWidth: 0, display: "grid", justifyItems: "center", gap: "7px", border: 0, padding: 0, background: "transparent", color: "#c9b58a", cursor: "pointer" }}>
                        <span style={{ width: "62px", height: "62px", display: "grid", placeItems: "center", border: "1px solid rgba(201,181,138,.78)", borderRadius: "50%", background: "rgba(201,181,138,.06)", fontSize: "30px", lineHeight: 1 }}>∞</span>
                        <span style={{ color: "#f4ead7", fontSize: "9px", whiteSpace: "nowrap" }}>Meus Boosts</span>
                      </button>
                      <button type="button" onClick={startBoostCheckout} disabled={boostPurchaseLoading} style={{ flex: "1 1 0", minWidth: 0, display: "grid", justifyItems: "center", gap: "7px", border: 0, padding: 0, background: "transparent", color: "#c9b58a", cursor: boostPurchaseLoading ? "wait" : "pointer", opacity: boostPurchaseLoading ? .55 : 1 }}>
                        <span style={{ width: "62px", height: "62px", display: "grid", placeItems: "center", border: "1px solid rgba(201,181,138,.78)", borderRadius: "50%", background: "rgba(201,181,138,.06)" }}><svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M4 16c3.1-7.1 7.2-7.1 12 0s8.9 7.1 12 0" stroke="#c9b58a" strokeWidth="2" strokeLinecap="round"/><path d="M4 16c3.1 7.1 7.2 7.1 12 0" stroke="#c9b58a" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 3"/><circle cx="23.5" cy="23.5" r="7" fill="#0b0b0b" stroke="#c9b58a" strokeWidth="1.4"/><path d="M25.5 20.8c-.5-.5-1.1-.7-2-.7-1 0-1.8.5-1.8 1.3 0 2 3.8.9 3.8 2.8 0 .8-.8 1.4-2 1.4-.9 0-1.7-.3-2.2-.9m2.2-5.1v5.9" stroke="#c9b58a" strokeWidth="1.1" strokeLinecap="round"/></svg></span>
                        <span style={{ color: "#f4ead7", fontSize: "9px", whiteSpace: "nowrap" }}>{boostPurchaseLoading ? "Aguarde..." : "Comprar Boosts"}</span>
                      </button>
                      <button type="button" onClick={startProfileViewCheckout} disabled={profileViewPurchaseLoading} style={{ flex: "1 1 0", minWidth: 0, display: "grid", justifyItems: "center", gap: "7px", border: 0, padding: 0, background: "transparent", color: "#c9b58a", cursor: profileViewPurchaseLoading ? "wait" : "pointer", opacity: profileViewPurchaseLoading ? .55 : 1 }}>
                        <span style={{ width: "62px", height: "62px", display: "grid", placeItems: "center", border: "1px solid rgba(201,181,138,.78)", borderRadius: "50%", background: "rgba(201,181,138,.06)" }}><svg width="31" height="31" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M3 16s4.7-8 13-8 13 8 13 8-4.7 8-13 8S3 16 3 16Z" stroke="#c9b58a" strokeWidth="1.8"/><circle cx="16" cy="16" r="4" stroke="#c9b58a" strokeWidth="1.5"/><circle cx="24.5" cy="24.5" r="6.2" fill="#0b0b0b" stroke="#c9b58a" strokeWidth="1.3"/><path d="M26.2 22.5c-.4-.4-.9-.6-1.6-.6-.8 0-1.4.4-1.4 1 0 1.6 3.1.7 3.1 2.3 0 .7-.7 1.2-1.7 1.2-.7 0-1.4-.3-1.8-.7m1.8-4.1v4.8" stroke="#c9b58a" strokeWidth="1" strokeLinecap="round"/></svg></span>
                        <span style={{ color: "#f4ead7", fontSize: "9px", whiteSpace: "nowrap" }}>{profileViewPurchaseLoading ? "Aguarde..." : "Comprar Viu Você"}</span>
                      </button>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", borderBottom: "1px solid #25221c" }}>
                      <button type="button" onClick={() => setOwnProfileGridTab("posts")} style={{ height: "48px", border: 0, borderBottom: ownProfileGridTab === "posts" ? "2px solid #c9b58a" : "2px solid transparent", background: "transparent", color: ownProfileGridTab === "posts" ? "#c9b58a" : "#77736b", fontSize: "11px", cursor: "pointer" }}><span style={{ fontSize: "16px" }}>▦</span><span style={{ marginLeft: "7px", letterSpacing: ".7px" }}>PUBLICAÇÕES</span></button>
                      <button type="button" onClick={() => setOwnProfileGridTab("photos")} style={{ height: "48px", border: 0, borderBottom: ownProfileGridTab === "photos" ? "2px solid #c9b58a" : "2px solid transparent", background: "transparent", color: ownProfileGridTab === "photos" ? "#c9b58a" : "#77736b", fontSize: "11px", cursor: "pointer" }}><span style={{ fontSize: "15px" }}>▧</span></button>
                      <button type="button" onClick={() => { setOwnProfileGridTab("tagged"); setMessage(""); }} style={{ height: "48px", border: 0, borderBottom: ownProfileGridTab === "tagged" ? "2px solid #c9b58a" : "2px solid transparent", background: "transparent", color: ownProfileGridTab === "tagged" ? "#c9b58a" : "#77736b", fontSize: "11px", cursor: "pointer" }}><span style={{ fontSize: "16px" }}>🔒</span></button>
                    </div>

                    {ownProfileGridTab === "tagged" ? <div style={{ padding: "44px 16px", textAlign: "center", color: "#f4ead7", fontSize: "12px" }}>As publicações em que você for marcado aparecerão aqui futuramente.</div>
                    : ownProfileGridTab === "photos" ? <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "3px", marginTop: "3px" }}>
                      {photos.map((photo, index) => <button key={photo.id || index} type="button" onClick={() => { setProfileOnboarding(false); setProfileEditMode(true); setMessage(""); }} style={{ padding: 0, aspectRatio: "1", border: 0, background: "#15130f", cursor: "pointer" }}><img src={photo.publicUrl} alt="Foto do perfil" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /></button>)}
                    </div>
                    : ownProfilePostsLoading ? <div style={{ padding: "48px 12px", textAlign: "center", color: "#f4ead7", fontSize: "12px" }}>Carregando suas publicações...</div>
                    : ownProfilePostsError ? <div style={{ padding: "30px 12px", textAlign: "center", color: "#b99b8b", fontSize: "11px", lineHeight: 1.6 }}>{ownProfilePostsError}</div>
                    : ownProfilePosts.length ? <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "3px", marginTop: "3px" }}>
                      {ownProfilePosts.map((post) => <button key={post.id} type="button" onClick={() => openOwnProfilePost(post)} aria-label="Abrir publicação" style={{ position: "relative", padding: 0, aspectRatio: "1", border: 0, background: "#15130f", overflow: "hidden", cursor: "pointer" }}>
                        {post.image_url ? <img src={post.image_url} alt="" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /> : <div style={{ width: "100%", height: "100%", padding: "12px", boxSizing: "border-box", display: "grid", placeItems: "center", background: "linear-gradient(145deg,#191711,#080808)", color: "#d8c69e", fontSize: "11px", lineHeight: 1.5, overflow: "hidden" }}>{post.content || "Publicação MOON"}</div>}
                        {post.image_url && post.content && <span style={{ position: "absolute", right: "8px", top: "8px", color: "#fff", textShadow: "0 1px 6px #000", fontSize: "16px" }}>▤</span>}
                      </button>)}
                    </div>
                    : <div style={{ padding: "42px 18px", textAlign: "center" }}>
                      <div style={{ width: "62px", height: "62px", display: "grid", placeItems: "center", margin: "0 auto 14px", border: "1px solid #51452f", borderRadius: "50%", color: "#c9b58a", fontSize: "25px" }}>▦</div>
                      <div style={{ color: "#f4ead7", fontSize: "15px", fontWeight: 650 }}>Compartilhe seu primeiro momento</div>
                      <p style={{ color: "#f4ead7", fontSize: "12px", lineHeight: 1.7, maxWidth: "280px", margin: "8px auto 16px" }}>Suas publicações aparecerão aqui em uma grade, para quem visitar seu perfil.</p>
                      <button type="button" onClick={() => { setScreen("inside"); setDiscoveryTab("feed"); setMessage(""); }} style={{ border: "1px solid #c9b58a", borderRadius: "10px", padding: "11px 17px", background: "#c9b58a", color: "#111", fontSize: "10px", fontWeight: 750, cursor: "pointer" }}>CRIAR PUBLICAÇÃO</button>
                    </div>}

                    {ownProfilePostSelected && <div
                      role="presentation"
                      onClick={() => setOwnProfilePostSelected(null)}
                      style={{ position: "fixed", inset: 0, zIndex: 10000, display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", background: "rgba(0,0,0,.88)", backdropFilter: "blur(12px)" }}
                    >
                      <section
                        role="dialog"
                        aria-modal="true"
                        aria-label="Publicação completa"
                        onClick={(event) => event.stopPropagation()}
                        style={{ position: "relative", width: "100%", maxWidth: "620px", maxHeight: "90dvh", overflowY: "auto", border: "1px solid rgba(201,181,138,.32)", borderRadius: "18px", background: "#0b0b0b", boxShadow: "0 24px 90px rgba(0,0,0,.65)" }}
                      >
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "15px 17px", borderBottom: "1px solid #25221c" }}>
                          <div style={{ minWidth: 0 }}>
                            <div style={{ color: "#f4ead7", fontSize: "13px", fontWeight: 650 }}>{profileDisplayName || "Seu perfil"}</div>
                            <div style={{ color: "#f4ead7", fontSize: "10px", marginTop: "4px" }}>{ownProfilePostSelected.created_at ? new Date(ownProfilePostSelected.created_at).toLocaleString("pt-BR", { dateStyle: "medium", timeStyle: "short" }) : "Publicação MOON"}</div>
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
                            {ownProfilePostSelected.user_id === currentUserId && <button type="button" disabled={Boolean(moonPostDeleting[ownProfilePostSelected.id])} onClick={() => deleteMoonPost(ownProfilePostSelected)} style={{ border: "1px solid rgba(224,110,110,.38)", borderRadius: "9px", padding: "9px 10px", background: "rgba(100,25,25,.16)", color: "#e6a0a0", fontSize: "10px", fontWeight: 700, cursor: moonPostDeleting[ownProfilePostSelected.id] ? "wait" : "pointer" }}>{moonPostDeleting[ownProfilePostSelected.id] ? "EXCLUINDO..." : "EXCLUIR"}</button>}
                            <button type="button" aria-label="Fechar publicação" onClick={() => setOwnProfilePostSelected(null)} style={{ flex: "0 0 38px", width: "38px", height: "38px", border: "1px solid #393329", borderRadius: "50%", background: "#15130f", color: "#f4ead7", fontSize: "22px", cursor: "pointer" }}>×</button>
                          </div>
                        </div>
                        {ownProfilePostSelected.image_url
                          ? <img src={ownProfilePostSelected.image_url} alt="Imagem da publicação" style={{ display: "block", width: "100%", maxHeight: "65dvh", objectFit: "contain", background: "#050505" }} />
                          : <div style={{ minHeight: "180px", display: "grid", placeItems: "center", padding: "28px 22px", color: "#e8dcc2", fontSize: "16px", lineHeight: 1.8, whiteSpace: "pre-wrap", overflowWrap: "anywhere", textAlign: "center", background: "radial-gradient(ellipse at top, rgba(201,181,138,.12), transparent 70%), #080808" }}>{ownProfilePostSelected.content || "Publicação sem texto."}</div>}
                        {ownProfilePostSelected.content && ownProfilePostSelected.image_url && <div style={{ padding: "17px 18px 20px", color: "#e3dbce", fontSize: "13px", lineHeight: 1.75, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{ownProfilePostSelected.content}</div>}
                        <div style={{ padding: "12px 18px 16px", borderTop: "1px solid #25221c" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "14px" }}>
                            <button type="button" disabled={Boolean(moonPostLikeLoading[ownProfilePostSelected.id]) || ownProfilePostSelected.socialLoading} onClick={toggleOwnProfilePostLike} aria-pressed={Boolean(ownProfilePostSelected.likedByMe)} style={{ display: "inline-flex", alignItems: "center", gap: "7px", border: 0, background: "transparent", color: ownProfilePostSelected.likedByMe ? "#e99a9a" : "#c9b58a", padding: "5px 0", cursor: "pointer", fontSize: "12px" }}>
                              <span style={{ fontSize: "21px", lineHeight: 1 }}>{ownProfilePostSelected.likedByMe ? "♥" : "♡"}</span> {ownProfilePostSelected.likesCount || 0} curtidas
                            </button>
                            <span style={{ color: "#c9b58a", fontSize: "12px" }}>💬 {(ownProfilePostSelected.comments || []).length} comentários</span>
                          </div>
                          {ownProfilePostSelected.socialLoading ? <div style={{ color: "#f4ead7", fontSize: "11px", padding: "8px 0" }}>Carregando interações...</div> : null}
                          {ownProfilePostSelected.socialError ? <div style={{ color: "#d9a5a5", fontSize: "11px", padding: "8px 0" }}>{ownProfilePostSelected.socialError}</div> : null}
                          {!ownProfilePostSelected.socialLoading && <>
                            {(ownProfilePostSelected.comments || []).length ? <div style={{ display: "grid", gap: "10px", marginBottom: "14px" }}>
                              {ownProfilePostSelected.comments.map((comment) => (
                                <div key={comment.id} style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px", width: "100%", textAlign: "left", padding: "9px 0", borderBottom: "1px solid #24211d" }}>
                                  <div style={{ minWidth: 0, flex: 1, color: "#d9d1c3", fontSize: "12px", lineHeight: 1.6, overflowWrap: "anywhere", textAlign: "left" }}>
                                    <div><strong style={{ color: "#c9b58a", marginRight: "6px" }}>{comment.author?.name || "Perfil MOON"}</strong>{comment.content}</div>
                                    <div style={{ color: "#f4ead7", fontSize: "9px", marginTop: "3px", textAlign: "left" }}>{comment.created_at ? new Date(comment.created_at).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" }) : "Agora"}</div>
                                  </div>
                                  {(comment.user_id === currentUserId || ownProfilePostSelected.user_id === currentUserId) && (
                                    <button type="button" title="Excluir comentário" aria-label="Excluir comentário" disabled={Boolean(ownProfileCommentDeleting[comment.id])} onClick={() => deleteOwnProfilePostComment(comment)} style={{ flexShrink: 0, border: 0, background: "transparent", color: "#a49a8a", padding: "5px", cursor: "pointer", opacity: ownProfileCommentDeleting[comment.id] ? .45 : 1 }}>
                                      {ownProfileCommentDeleting[comment.id] ? "…" : "🗑"}
                                    </button>
                                  )}
                                </div>
                              ))}
                            </div> : <div style={{ color: "#f4ead7", fontSize: "11px", marginBottom: "14px" }}>Ainda não há comentários. Seja o primeiro.</div>}
                            <form onSubmit={(event) => { event.preventDefault(); submitOwnProfilePostComment(); }} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                              <input value={moonPostCommentDrafts[ownProfilePostSelected.id] || ""} onChange={(event) => setMoonPostCommentDrafts((current) => ({ ...current, [ownProfilePostSelected.id]: event.target.value }))} maxLength={1000} placeholder="Escreva um comentário..." style={{ flex: 1, minWidth: 0, border: "1px solid #302a20", borderRadius: "9px", padding: "11px", background: "#080808", color: "#f4ead7", font: "inherit", fontSize: "12px" }} />
                              <button type="submit" disabled={!(moonPostCommentDrafts[ownProfilePostSelected.id] || "").trim() || Boolean(moonPostCommentLoading[ownProfilePostSelected.id])} style={{ border: "1px solid #c9b58a", borderRadius: "9px", padding: "10px 12px", background: "#c9b58a", color: "#111", fontSize: "10px", fontWeight: 700, cursor: "pointer", opacity: moonPostCommentLoading[ownProfilePostSelected.id] ? .6 : 1 }}>{moonPostCommentLoading[ownProfilePostSelected.id] ? "..." : "ENVIAR"}</button>
                            </form>
                          </>}
                        </div>
                      </section>
                    </div>}


                  </div>
                  </>
                );
              })()}

              <div style={{ display: "flex", justifyContent: "center", alignItems: "center", marginTop: "28px", paddingBottom: "12px" }}>
                <button
                  type="button"
                  onClick={handleLogout}
                  style={{
                    height: "38px",
                    minWidth: "120px",
                    padding: "0 20px",
                    border: "1px solid #c9b58a",
                    borderRadius: "999px",
                    background: "rgba(201,181,138,.06)",
                    color: "#c9b58a",
                    fontSize: "9px",
                    letterSpacing: "1.4px",
                    cursor: "pointer",
                  }}
                >
                  SAIR
                </button>
              </div>
            </>
          ) : (
            <section className="form-screen" style={{ minHeight: "auto", padding: "0" }}>
              <div className="moon-logo">MOON</div>
              <h1>{profileOnboarding ? "Complete seu perfil" : "Editar perfil"}</h1>
              <p className="form-subtitle">{profileOnboarding ? "Adicione suas informações para começar a usar a MOON. A foto é opcional e pode ser adicionada depois." : "Atualize suas informações."}</p>

              {/* FOTOS */}
              <div className="photo-section">
                <p className="photo-counter">FOTOS {photos.length}/3</p>
                <div className="photo-grid">
                  {photos.map((photo) => (
                    <div key={photo.id} className="photo-card">
                      <img src={photo.publicUrl} alt="Foto de perfil" />
                      {photo.is_primary && <span className="primary-label">PRINCIPAL</span>}
                      <button type="button" className="photo-star" onClick={() => handleSetPrimary(photo.id)} disabled={photoLoading || photo.is_primary}></button>
                      <button type="button" className="photo-delete" onClick={() => handleDeletePhoto(photo)} disabled={photoLoading}>×</button>
                    </div>
                  ))}
                </div>
                {photos.length < 3 && (
                  <>
                    <label className="moon-upload">
                      <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handlePhotoChange} />
                      <span className="moon-upload-icon">＋</span>
                      <span className="moon-upload-text">{photoFile ? photoFile.name : "ADICIONAR FOTO"}</span>
                      <span className="moon-upload-subtext">JPG, PNG ou WEBP · até 10 MB</span>
                    </label>
                    {photoFile && <button type="button" onClick={handlePhotoUpload} disabled={photoLoading}>{photoLoading ? "ENVIANDO..." : "CONFIRMAR FOTO"}</button>}
                  </>
                )}
              </div>

              {/* LOCALIZAÇÃO */}
              <div className="photo-section" style={{ marginTop: "10px", marginBottom: "25px" }}>
                <p className="photo-counter">LOCALIZAÇÃO</p>
                <p className="form-subtitle" style={{ marginTop: "0", marginBottom: "15px" }}>A MOON usa sua localização para encontrar pessoas próximas. Sua cidade não precisa ser informada.</p>
                <button type="button" onClick={handleUseLocation} disabled={locationLoading} style={{ borderRadius: "10px" }}>
                  {locationLoading ? "LOCALIZANDO..." : locationSaved ? "ATUALIZAR LOCALIZAÇÃO" : "USAR MINHA LOCALIZAÇÃO"}
                </button>
                {locationSaved && <p className="form-subtitle" style={{ marginTop: "12px", marginBottom: "0", color: "#c9b58a" }}>✓ Localização salva</p>}
              </div>

              <form onSubmit={handleProfileSubmit}>
                <div style={{ marginBottom: "22px" }}>
                  <p style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "2px", margin: "0 0 10px" }}>NOME</p>
                  <input
                    type="text"
                    value={profileDisplayName}
                    onChange={(event) => setProfileDisplayName(event.target.value.slice(0, 8))}
                    maxLength={8}
                    style={{
                      width: "100%",
                      height: "48px",
                      boxSizing: "border-box",
                      background: "rgba(201, 181, 138, 0.035)",
                      border: "1px solid #292929",
                      borderRadius: "10px",
                      color: "#f4ead7",
                      padding: "0 14px",
                      outline: "none",
                      fontFamily: "inherit",
                      fontSize: "13px",
                    }}
                  />
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "10px",
                      marginTop: "8px",
                    }}
                  >
                    <p
                      className="form-subtitle"
                      style={{
                        margin: 0,
                        color: "#f4ead7",
                      }}
                    >
                      O nome pode ter no máximo 8 caracteres.
                    </p>
                    <span
                      style={{
                        color: profileDisplayName.length >= 8 ? "#c9b58a" : "#77736b",
                        fontSize: "9px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {profileDisplayName.length}/8
                    </span>
                  </div>
                </div>

                <div style={{ marginBottom: "22px" }}>
                  <p style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "2px", margin: "0 0 10px" }}>DATA DE NASCIMENTO</p>
                  <input
                    type="date"
                    value={profileBirthDate || ""}
                    max={new Date().toISOString().slice(0, 10)}
                    onChange={(event) => setProfileBirthDate(event.target.value)}
                    required
                    style={{
                      width: "100%",
                      height: "48px",
                      boxSizing: "border-box",
                      background: "rgba(201, 181, 138, 0.035)",
                      border: "1px solid #292929",
                      borderRadius: "10px",
                      color: "#f4ead7",
                      padding: "0 14px",
                      outline: "none",
                      fontFamily: "inherit",
                      fontSize: "13px",
                      colorScheme: "dark",
                    }}
                  />
                  <p className="form-subtitle" style={{ marginTop: "8px", marginBottom: "0" }}>Use sua data de nascimento verdadeira. É necessário ter 18 anos ou mais para aparecer no Discovery.</p>
                </div>

                <div style={{ marginBottom: "22px" }}>
                  <p style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "2px", margin: "0 0 10px" }}>IDENTIDADE</p>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
                    {["Homem cis", "Homem trans", "Não binário"].map((option) => (
                      <button key={option} type="button" onClick={() => setProfileForm({ ...profileForm, gender: option })} style={{ height: "44px", border: profileForm.gender === option ? "1px solid #c9b58a" : "1px solid #292929", background: profileForm.gender === option ? "#15130f" : "#0b0b0b", color: profileForm.gender === option ? "#f4ead7" : "#c9b58a", fontSize: "10px", letterSpacing: "0.7px", cursor: "pointer", borderRadius: "10px" }}>{option}</button>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: "22px" }}>
                  <p style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "2px", margin: "0 0 10px" }}>SEXUALIDADE</p>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px" }}>
                    {["Gay", "Bissexual", "Pansexual", "Outra"].map((option) => (
                      <button key={option} type="button" onClick={() => setProfileForm({ ...profileForm, sexuality: option })} style={{ height: "44px", border: profileForm.sexuality === option ? "1px solid #c9b58a" : "1px solid #292929", background: profileForm.sexuality === option ? "#15130f" : "#0b0b0b", color: profileForm.sexuality === option ? "#f4ead7" : "#c9b58a", fontSize: "10px", letterSpacing: "1px", cursor: "pointer", borderRadius: "10px" }}>{option}</button>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: "22px" }}>
                  <p style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "2px", margin: "0 0 10px" }}>POSIÇÃO</p>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
                    {["Ativo", "Passivo", "Versátil"].map((option) => (
                      <button key={option} type="button" onClick={() => setProfileForm({ ...profileForm, position: option })} style={{ height: "44px", border: profileForm.position === option ? "1px solid #c9b58a" : "1px solid #292929", background: profileForm.position === option ? "#15130f" : "#0b0b0b", color: profileForm.position === option ? "#f4ead7" : "#c9b58a", fontSize: "10px", letterSpacing: "1px", cursor: "pointer", borderRadius: "10px" }}>{option}</button>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: "22px" }}>
                  <p style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "2px", margin: "0 0 10px" }}>DISPONIBILIDADE</p>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px" }}>
                    {["Agora", "Mais tarde", "Outro dia", "Conversar"].map((option) => (
                      <button key={option} type="button" onClick={() => setProfileForm({ ...profileForm, availability: option })} style={{ height: "44px", border: profileForm.availability === option ? "1px solid #c9b58a" : "1px solid #292929", background: profileForm.availability === option ? "#15130f" : "#0b0b0b", color: profileForm.availability === option ? "#f4ead7" : "#c9b58a", fontSize: "10px", letterSpacing: "1px", cursor: "pointer", borderRadius: "10px" }}>{option}</button>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: "22px" }}>
                  <p style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "2px", margin: "0 0 10px" }}>PROFISSÃO</p>
                  <input
                    type="text"
                    name="profession"
                    value={profileForm.profession}
                    onChange={handleProfileChange}
                    placeholder="Ex.: Designer, empresário, estudante..."
                    maxLength={80}
                    style={{
                      width: "100%",
                      height: "48px",
                      boxSizing: "border-box",
                      background: "rgba(201, 181, 138, 0.035)",
                      border: "1px solid #292929",
                      borderRadius: "10px",
                      color: "#f4ead7",
                      padding: "0 14px",
                      outline: "none",
                      fontFamily: "inherit",
                      fontSize: "13px",
                    }}
                  />
                </div>

                <div style={{ marginBottom: "22px" }}>
                  <p style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "2px", margin: "0 0 10px" }}>EDUCAÇÃO / ESTUDOS</p>
                  <input
                    type="text"
                    name="education"
                    value={profileForm.education}
                    onChange={handleProfileChange}
                    placeholder="Ex.: Publicidade, Administração, ensino médio..."
                    maxLength={100}
                    style={{
                      width: "100%",
                      height: "48px",
                      boxSizing: "border-box",
                      background: "rgba(201, 181, 138, 0.035)",
                      border: "1px solid #292929",
                      borderRadius: "10px",
                      color: "#f4ead7",
                      padding: "0 14px",
                      outline: "none",
                      fontFamily: "inherit",
                      fontSize: "13px",
                    }}
                  />
                </div>

                <div style={{ marginBottom: "22px" }}>
                  <p style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "2px", margin: "0 0 10px" }}>INSTAGRAM</p>
                  <input
                    type="text"
                    name="instagram_username"
                    value={profileForm.instagram_username}
                    onChange={handleProfileChange}
                    placeholder="@seuusuario"
                    maxLength={40}
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    style={{
                      width: "100%",
                      height: "48px",
                      boxSizing: "border-box",
                      background: "rgba(201, 181, 138, 0.035)",
                      border: "1px solid #292929",
                      borderRadius: "10px",
                      color: "#f4ead7",
                      padding: "0 14px",
                      outline: "none",
                      fontFamily: "inherit",
                      fontSize: "13px",
                    }}
                  />
                  <p style={{ color: "#f4ead7", fontSize: "9px", lineHeight: "1.6", margin: "7px 0 0" }}>Seu Instagram ficará visível no perfil para quem você decidir conhecer.</p>
                </div>

                {[
                  { label: "INTENÇÃO", key: "intention", options: ["Relacionamento", "Conhecer", "Casual", "Amizade", "Conversar", "Ainda não sei"] },
                  { label: "VÍCIOS / HÁBITOS", key: "habits", options: ["Fuma", "Não fuma", "Bebe", "Não bebe"] },
                  { label: "HOBBIES E ESTILO DE VIDA", key: "hobbies", options: ["Academia", "Esportes", "Praia", "Natureza", "Viagens", "Games", "Filmes e séries", "Música", "Culinária", "Gastronomia", "Leitura", "Arte", "Fotografia", "Festas", "Animais", "Carros", "Tecnologia", "Cultura"] },
                  { label: "PERSONALIDADE", key: "personality", options: ["Extrovertido", "Introvertido", "Comunicativo", "Reservado", "Romântico", "Carinhoso", "Aventureiro", "Tranquilo", "Divertido", "Sério", "Espontâneo", "Caseiro", "Sociável"] },
                  { label: "RELACIONAMENTO", key: "relationship", options: ["Solteiro", "Relacionamento aberto", "Monogâmico", "Não monogâmico"] },
                  { label: "INTERESSES", key: "interests", options: ["Gastronomia", "Moda", "Negócios", "Finanças", "Cinema", "Política", "Espiritualidade"] },
                  { label: "IDIOMAS", key: "languages", options: ["Português", "Inglês", "Espanhol", "Francês", "Italiano", "Alemão", "Libras", "Outro"] },
                ].map((section) => (
                  <div key={section.key} style={{ marginBottom: "22px" }}>
                    <p style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "2px", margin: "0 0 10px" }}>{section.label}</p>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px" }}>
                      {section.options.map((option) => {
                        const selected = profileForm[section.key].includes(option);
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() =>
                              setProfileForm((current) => ({
                                ...current,
                                [section.key]: selected
                                  ? current[section.key].filter((item) => item !== option)
                                  : [...current[section.key], option],
                              }))
                            }
                            style={{
                              minHeight: "44px",
                              border: selected ? "1px solid #c9b58a" : "1px solid #292929",
                              background: selected ? "#15130f" : "#0b0b0b",
                              color: selected ? "#f4ead7" : "#c9b58a",
                              fontSize: "10px",
                              letterSpacing: "0.7px",
                              cursor: "pointer",
                              borderRadius: "10px",
                            }}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}

                <textarea
                  name="bio"
                  placeholder="Conte um pouco sobre você..."
                  value={profileForm.bio}
                  onChange={handleProfileChange}
                  style={{
                    width: "100%",
                    minHeight: "120px",
                    resize: "vertical",
                    boxSizing: "border-box",
                    background: "rgba(201, 181, 138, 0.035)",
                    border: "1px solid #292929",
                    borderRadius: "10px",
                    color: "#f4ead7",
                    padding: "16px",
                    outline: "none",
                    fontFamily: "inherit",
                    fontSize: "13px",
                    lineHeight: "1.7",
                    letterSpacing: "0.2px",
                    boxShadow: "none"
                  }}
                />
                <button type="submit" disabled={loading}>{loading ? "SALVANDO..." : profileOnboarding ? "CONCLUIR PERFIL" : "SALVAR ALTERAÇÕES"}</button>
              </form>

              {message && <p className="form-subtitle">{message}</p>}

              {!profileOnboarding && (
                <button className="back-button" onClick={() => setProfileEditMode(false)}>CANCELAR</button>
              )}
            </section>
          )}
        </section>
      )}

            {/* CONEXÕES / INTERESSES */}

      {screen === "likes" && (
        <section
          style={{
            width: "100%",
            maxWidth: "700px",
            minHeight: "100vh",
            padding: "30px 20px",
          }}
        >

          <div
            style={{
              display: "flex",
              justifyContent: "flex-start",
              marginBottom: "18px",
            }}
          >
            <button
              type="button"
              onClick={() => { setScreen("inside"); setMessage(""); }}
              style={{
                border: "none",
                background: "transparent",
                color: "#c9b58a",
                fontSize: "10px",
                letterSpacing: "1.8px",
                cursor: "pointer",
                padding: "4px 0",
              }}
            >
              ← VOLTAR
            </button>
          </div>

          <div style={{ textAlign: "center", marginBottom: "30px" }}>
            <div className="moon-logo">MOON</div>
            <p className="moon-tagline">FIND YOUR NIGHT.</p>
            <p style={{ color: "#c9b58a", fontSize: "11px", letterSpacing: "2px", marginTop: "20px" }}>
              INTERAÇÕES
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "8px", marginBottom: "24px", borderRadius: "10px" }}>
            {[
              ["conexoes", "CONEXÕES"],
              ["interesses", "INTERESSES"],
              ["quemviu", "VIU VOCÊ"],
            ].map(([tab, label]) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setLikesTab(tab);
                  if (tab === "conexoes") {
                    markNotificationsAsRead("match");
                  } else if (tab === "quemviu") {
                    openProfileViewers();
                  }
                }}
                style={{
                  height: "42px",
                  border: `1px solid ${likesTab === tab ? "#c9b58a" : "#292929"}`,
                  borderRadius: "10px",
                  background: likesTab === tab ? "#15130f" : "#0b0b0b",
                  color: likesTab === tab ? "#c9b58a" : "#77736b",
                  fontSize: "10px",
                  letterSpacing: "1.8px",
                  cursor: "pointer",
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
                  <span>{label}</span>
                  {tab === "conexoes" && notificationCount.match > 0 && (
                    <span
                      style={{
                        minWidth: "17px",
                        height: "17px",
                        padding: "0 5px",
                        borderRadius: "999px",
                        background: "#c9b58a",
                        color: "#111",
                        fontSize: "9px",
                        fontWeight: 700,
                        letterSpacing: "0",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        lineHeight: 1,
                      }}
                    >
                      {notificationCount.match > 99 ? "99+" : notificationCount.match}
                    </span>
                  )}
                </span>
              </button>
            ))}
          </div>

          {likesTab === "conexoes" ? (
            connectionsLoading ? (
              <MoonSkeleton rows={3} />
            ) : matchedProfiles.length === 0 ? (
              <div style={{ textAlign: "center", padding: "70px 20px", border: "1px solid #191919", background: "#0b0b0b" }}>
                <p style={{ color: "#f4ead7", fontSize: "18px", letterSpacing: "3px", marginBottom: "15px" }}>
                  NENHUMA CONEXÃO
                </p>
                <p style={{ color: "#f4ead7", fontSize: "12px", lineHeight: "1.7", maxWidth: "400px", margin: "0 auto" }}>
                  Quando houver uma conexão mútua, ela aparecerá aqui.
                </p>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "8px" }}>
                {matchedProfiles.map((profile) => (
                  <button
                    key={profile.id}
                    type="button"
                    onClick={() => handleChat(profile, "likes")}
                    style={{
                      width: "100%",
                      padding: 0,
                      border: "1px solid #202020",
                      background: "#0b0b0b",
                      cursor: "pointer",
                      overflow: "hidden",
                      textAlign: "left",
                    }}
                  >
                    <div style={{ aspectRatio: "1 / 1", background: "#111", overflow: "hidden" }}>
                      {profile.photoUrl ? (
                        <img src={captureShieldActive ? undefined : profile.photoUrl} alt={profile.name || "Perfil"} {...protectedMediaProps} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                      ) : (
                        <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "#f4ead7", fontSize: "10px", letterSpacing: "1px" }}>
                          SEM FOTO
                        </div>
                      )}
                    </div>
                    <div style={{ padding: "10px" }}>
                      <div style={{ color: "#f4ead7", fontSize: "13px", fontWeight: "600", letterSpacing: "0.5px" }}>
                        {profile.name || "Usuário"}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )
          ) : likesTab === "quemviu" ? (
            <React.Fragment key={statusClock}>
            {profileViewAccessLoading ? (
              <MoonSkeleton rows={3} />
            ) : !profileViewAccess?.has_access ? (
              <div style={{ textAlign: "center", padding: "70px 20px", border: "1px solid #191919", background: "#0b0b0b", borderRadius: "10px" }}>
                <div style={{ color: "#c9b58a", fontSize: "22px", marginBottom: "16px" }}>◉</div>
                <p style={{ color: "#f4ead7", fontSize: "18px", letterSpacing: "3px", marginBottom: "15px" }}>ACESSO PRIVADO</p>
                <p style={{ color: "#f4ead7", fontSize: "12px", lineHeight: "1.7", maxWidth: "400px", margin: "0 auto 20px" }}>Descubra quem demonstrou interesse e abriu seu perfil.</p>
                <button
                  type="button"
                  onClick={startProfileViewCheckout}
                  disabled={profileViewPurchaseLoading}
                  style={{
                    width: "100%",
                    maxWidth: "360px",
                    height: "48px",
                    border: "1px solid #c9b58a",
                    borderRadius: "10px",
                    background: "rgba(201,181,138,0.08)",
                    color: "#c9b58a",
                    fontSize: "10px",
                    letterSpacing: "1.7px",
                    fontWeight: "600",
                    cursor: profileViewPurchaseLoading ? "default" : "pointer",
                    opacity: profileViewPurchaseLoading ? .55 : 1,
                  }}
                >
                  {profileViewPurchaseLoading ? "ABRINDO PAGAMENTO..." : "COMPRAR VIU VOCÊ • R$ 10,00"}
                </button>
              </div>
            ) : viewedProfiles.length === 0 ? (
              <div style={{ textAlign: "center", padding: "70px 20px", border: "1px solid #191919", background: "#0b0b0b", borderRadius: "10px" }}>
                <p style={{ color: "#f4ead7", fontSize: "18px", letterSpacing: "3px", marginBottom: "15px" }}>NINGUÉM VIU VOCÊ AINDA</p>
                <p style={{ color: "#f4ead7", fontSize: "12px", lineHeight: "1.7", maxWidth: "400px", margin: "0 auto" }}>Quando alguém abrir seu perfil, essa pessoa aparecerá aqui.</p>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "8px" }}>
                {viewedProfiles.map((profile) => (
                  <button key={profile.id} type="button" onClick={() => handleChat(profile, "likes")} style={{ width: "100%", padding: 0, border: "1px solid #202020", borderRadius: "10px", background: "#0b0b0b", cursor: "pointer", overflow: "hidden", textAlign: "left" }}>
                    <div style={{ aspectRatio: "1 / 1", background: "#111", overflow: "hidden" }}>
                      {profile.photoUrl ? (
                        <img src={captureShieldActive ? undefined : profile.photoUrl} alt={profile.name || "Perfil"} {...protectedMediaProps} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                      ) : (
                        <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "#f4ead7", fontSize: "10px", letterSpacing: "1px" }}>SEM FOTO</div>
                      )}
                    </div>
                    <div style={{ padding: "10px" }}>
                      <div style={{ color: "#f4ead7", fontSize: "13px", fontWeight: "600", letterSpacing: "0.5px" }}>{profile.name || "Usuário"}</div>
                      <div style={{ color: "#c9b58a", fontSize: "9px", letterSpacing: "0.7px", marginTop: "5px" }}>{formatProfileViewTime(profile.viewed_at)}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
            </React.Fragment>
          ) : likesLoading ? (
            <MoonSkeleton rows={3} />
          ) : likedProfiles.length === 0 ? (
            <div style={{ textAlign: "center", padding: "70px 20px", border: "1px solid #191919", background: "#0b0b0b" }}>
              <p style={{ color: "#f4ead7", fontSize: "18px", letterSpacing: "3px", marginBottom: "15px" }}>
                NENHUM INTERESSE
              </p>
              <p style={{ color: "#f4ead7", fontSize: "12px", lineHeight: "1.7", maxWidth: "400px", margin: "0 auto" }}>
                Aqui aparecem as pessoas que demonstraram interesse em você.
              </p>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "8px" }}>
              {likedProfiles.map((profile) => (
                <button
                  key={profile.id}
                  type="button"
                  onClick={() => handleChat(profile, "likes")}
                  style={{
                    width: "100%",
                    padding: "0",
                    border: "1px solid #202020",
                    background: "#0b0b0b",
                    color: "#f4ead7",
                    cursor: "pointer",
                    textAlign: "left",
                    overflow: "hidden",
                  }}
                >
                  <div style={{ width: "100%", aspectRatio: "1 / 1", overflow: "hidden", background: "#101010" }}>
                    {profile.photoUrl ? (
                      <img src={captureShieldActive ? undefined : profile.photoUrl} alt={profile.name || "Perfil MOON"} {...protectedMediaProps} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    ) : (
                      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "#3b3832", fontSize: "9px", letterSpacing: "1px" }}>MOON</div>
                    )}
                  </div>
                  <div style={{ padding: "10px" }}>
                    <div style={{ color: "#f4ead7", fontSize: "12px", letterSpacing: "0.7px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {profile.name || "Sem nome"}{Number.isInteger(calculateAge(profile.birth_date)) ? `, ${calculateAge(profile.birth_date)}` : ""}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

        </section>
      )}

      {/* CONVERSAS */}

      {screen === "conversations" && (
        <section
          style={{
            width: "100%",
            maxWidth: "700px",
            minHeight: "100vh",
            padding: "30px 20px",
          }}
        >
          <div
            style={{
              textAlign: "center",
              marginBottom: "35px",
            }}
          >
            <div className="moon-logo">
              MOON
            </div>

            <p className="moon-tagline">
              FIND YOUR NIGHT.
            </p>

            <p
              style={{
                color: "#f4ead7",
                fontSize: "11px",
                letterSpacing: "2px",
                marginTop: "20px",
              }}
            >
              CONVERSAS
            </p>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "flex-start",
              marginBottom: "18px",
            }}
          >
            <button
              type="button"
              onClick={() => setScreen("inside")}
              style={{
                border: "none",
                background: "transparent",
                color: "#c9b58a",
                fontSize: "10px",
                letterSpacing: "1.8px",
                cursor: "pointer",
                padding: "4px 0",
              }}
            >
              ← VOLTAR
            </button>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
              gap: "8px",
              marginBottom: "20px",
            }}
          >
            {[
              ["all", "TODAS"],
              ["unread", "NÃO LIDAS"],
              ["online", "ONLINE"],
              ["distance", "DISTÂNCIA"],
            ].map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setConversationFilter(value)}
                style={{
                  minHeight: "38px",
                  border:
                    conversationFilter === value
                      ? "1px solid #c9b58a"
                      : "1px solid #2a2722",
                  background:
                    conversationFilter === value
                      ? "#15130f"
                      : "#0b0b0b",
                  color:
                    conversationFilter === value
                      ? "#f4ead7"
                      : "#c9b58a",
                  fontSize: "9px",
                  letterSpacing: "1.2px",
                  cursor: "pointer",
                  padding: "8px 5px",
                  borderRadius: "10px",
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {conversationsLoading ? (
            <MoonSkeleton rows={4} />
          ) : filteredConversations.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "70px 20px",
                border: "1px solid #191919",
                background: "#0b0b0b",
                borderRadius: "10px",
              }}
            >
              <p
                style={{
                  color: "#f4ead7",
                  fontSize: "18px",
                  letterSpacing: "3px",
                  marginBottom: "15px",
                }}
              >
                NENHUMA CONVERSA
              </p>

              <p
                style={{
                  color: "#f4ead7",
                  fontSize: "12px",
                  lineHeight: "1.7",
                  maxWidth: "400px",
                  margin: "0 auto",
                }}
              >
                Quando você iniciar uma conversa,
                ela aparecerá aqui.
              </p>
            </div>
          ) : (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              {filteredConversations.map((conversation) => {
                const profile = conversation.profile;

                return (
                  <button
                    key={conversation.id}
                    type="button"
                    onClick={() =>
                      handleChat(profile, "conversations")
                    }
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      gap: "14px",
                      padding: "12px",
                      border: "1px solid #202020",
                      background: "#0b0b0b",
                      color: "#f4ead7",
                      cursor: "pointer",
                      textAlign: "left",
                      borderRadius: "10px",
                    }}
                  >
                    <div
                      style={{
                        width: "58px",
                        height: "58px",
                        flexShrink: 0,
                        overflow: "hidden",
                        background: "#101010",
                        border: "1px solid #292929",
                        borderRadius: "8px",
                      }}
                    >
                      {conversation.photoUrl ? (
                        <img
                          src={conversation.photoUrl}
                          alt={profile.name || "Perfil MOON"}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block",
                          }}
                        />
                      ) : (
                        <div
                          style={{
                            width: "100%",
                            height: "100%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#3b3832",
                            fontSize: "9px",
                            letterSpacing: "1px",
                          }}
                        >
                          MOON
                        </div>
                      )}
                    </div>

                    <div
                      style={{
                        minWidth: 0,
                        flex: 1,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
                        <span
                          style={{
                            color: "#f4ead7",
                            fontSize: "14px",
                            letterSpacing: "1px",
                          }}
                        >
                          {profile.name || "Sem nome"}
                        </span>

                        {profile.birth_date && (
                          <span
                            style={{
                              color: "#c9b58a",
                              fontSize: "10px",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {calculateAge(profile.birth_date)}
                          </span>
                        )}
                      </div>

                      <div
                        style={{
                          color: "#f4ead7",
                          fontSize: "10px",
                          marginTop: "6px",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {conversation.lastMessage?.content ||
                          "Inicie a conversa"}
                      </div>

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          marginTop: "6px",
                          fontSize: "8px",
                          letterSpacing: "0.8px",
                        }}
                      >
                        <span
                          style={{
                            color:
                              getOnlineStatus(
                                profile.last_active_at
                              ) === "ATIVO AGORA"
                                ? "#c9b58a"
                                : "#77736b",
                          }}
                        >
                          ● {getOnlineStatus(profile.last_active_at)}
                        </span>

                        {conversation.distanceKm !== null && (
                          <span style={{ color: "#f4ead7" }}>
                            · {formatDistance(conversation.distanceKm)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        flexShrink: 0,
                      }}
                    >
                      <span
                        role="button"
                        tabIndex={0}
                        onClick={(event) => {
                          event.stopPropagation();
                          handleDeleteConversation(conversation.id);
                        }}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            event.stopPropagation();
                            handleDeleteConversation(conversation.id);
                          }
                        }}
                        aria-label="Excluir conversa"
                        title="Excluir conversa"
                        style={{
                          width: "28px",
                          height: "28px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#f4ead7",
                          fontSize: "14px",
                          cursor: "pointer",
                          userSelect: "none",
                        }}
                      >
                        ×
                      </span>

                      <span
                        role="button"
                        tabIndex={0}
                        onClick={(event) => {
                          event.stopPropagation();
                          handleTogglePinnedConversation(conversation.id);
                        }}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            event.stopPropagation();
                            handleTogglePinnedConversation(conversation.id);
                          }
                        }}
                        aria-label={
                          pinnedConversationIds.includes(conversation.id)
                            ? "Desafixar conversa"
                            : "Fixar conversa"
                        }
                        title={
                          pinnedConversationIds.includes(conversation.id)
                            ? "Desafixar conversa"
                            : "Fixar conversa"
                        }
                        style={{
                          width: "28px",
                          height: "28px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: pinnedConversationIds.includes(conversation.id)
                            ? "#c9b58a"
                            : "#55524c",
                          fontSize: "14px",
                          cursor: "pointer",
                          userSelect: "none",
                        }}
                      >
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          aria-hidden="true"
                        >
                          <path
                            d="M8 3H16L15 9L18.5 13H5.5L9 9L8 3Z"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M12 13V21"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>

                      {conversation.unreadCount > 0 && (
                        <span
                          style={{
                            minWidth: "20px",
                            height: "20px",
                            padding: "0 6px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: "999px",
                            background: "#c9b58a",
                            color: "#0b0b0b",
                            fontSize: "10px",
                            fontWeight: 700,
                            lineHeight: 1,
                          }}
                        >
                          {conversation.unreadCount > 99
                            ? "99+"
                            : conversation.unreadCount}
                        </span>
                      )}

                      <span
                        style={{
                          color: "#c9b58a",
                          fontSize: "18px",
                        }}
                      >
                        ›
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {message && (
            <p
              style={{
                textAlign: "center",
                color: "#c9b58a",
                fontSize: "11px",
                marginTop: "20px",
              }}
            >
              {message}
            </p>
          )}

        </section>
      )}

      {/* CHAT */}

      {screen === "chat" && (
        <section
          style={{
            width: "100%",
            maxWidth: "700px",
            minHeight: "100vh",
            padding: "120px 20px 30px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              position: "fixed",
              top: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: "min(700px, calc(100% - 40px))",
              zIndex: 1000,
              display: "flex",
              alignItems: "center",
              gap: "14px",
              padding: "14px 0 20px",
              borderBottom: "1px solid #202020",
              background: "#050505",
            }}
          >
            <button
              type="button"
              className="back-button"
              onClick={() => {
                setShowChatMenu(false);
                setScreen(chatOrigin);
                setChatTarget(null);
                setChatConversation(null);
                setChatMessages([]);
                setChatUnreadDividerMessageId(null);
                setChatText("");
                setChatReplyToMessage(null);
                setChatIcebreaker(null);
                setChatConnection(null);
                setChatFollowUpSuggestion(null);
                setChatDeepSuggestion(null);
                setShowChatMenu(false);
                setShowChatAttachMenu(false);
                setChatMediaMode(null);
                setMessage("");
              }}
              style={{
                marginTop: 0,
                marginRight: "auto",
              }}
            >
              VOLTAR
            </button>

            <div
              style={{
                textAlign: "center",
                flex: 1,
              }}
            >
              <div
                style={{
                  color: "#f4ead7",
                  fontSize: "18px",
                  letterSpacing: "2px",
                  lineHeight: 1.2,
                }}
              >
                {chatTarget?.name || "CONVERSA"}
              </div>

              <button
                type="button"
                onClick={() => {
                  if (chatTarget?.id) {
                    openChatProfile(chatTarget);
                  }
                }}
                disabled={!chatTarget?.id}
                style={{
                  marginTop: "7px",
                  border: "1px solid #292929",
                  background: "transparent",
                  color: "#c9b58a",
                  padding: "6px 11px",
                  fontSize: "8px",
                  letterSpacing: "1.6px",
                  cursor: chatTarget?.id ? "pointer" : "default",
                  fontFamily: "inherit",
                  opacity: chatTarget?.id ? 1 : 0.5,
                }}
              >
                VER PERFIL
              </button>
            </div>


            <div
              style={{
                width: "90px",
                position: "relative",
                display: "flex",
                justifyContent: "flex-end",
              }}
            >
              <button
                type="button"
                onClick={openPrivateVault}
                aria-label="Abrir MOON Private"
                title="MOON Private"
                style={{ width: "38px", height: "38px", border: "1px solid #c9b58a", background: "transparent", color: "#c9b58a", cursor: "pointer", fontSize: "17px", marginRight: "7px" }}
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ display: "block", margin: "auto" }}>
                  <rect x="5" y="10" width="14" height="11" rx="2.2" stroke="currentColor" strokeWidth="1.55" />
                  <path d="M8 10V7.4a4 4 0 0 1 8 0V10" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" />
                  <circle cx="12" cy="15.3" r="1.15" fill="currentColor" />
                  <path d="M12 16.4v1.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => setShowChatMenu((value) => !value)}
                aria-label="Opções da conversa"
                style={{
                  width: "42px",
                  height: "38px",
                  border: "1px solid #292929",
                  background: "transparent",
                  color: "#c9b58a",
                  cursor: "pointer",
                  fontSize: "20px",
                  lineHeight: "1",
                }}
              >
                ⋮
              </button>

              {showChatMenu && (
                <div
                  style={{
                    position: "absolute",
                    top: "46px",
                    right: 0,
                    width: "190px",
                    background: "#0b0b0b",
                    border: "1px solid #292929",
                    boxShadow: "0 18px 45px rgba(0,0,0,0.55)",
                    zIndex: 50,
                    padding: "6px",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setShowChatMenu(false);
                      handleBlock(chatTarget);
                    }}
                    style={{ width: "100%", height: "42px", border: "none", background: "transparent", color: "#c9b58a", textAlign: "left", padding: "0 12px", fontSize: "9px", letterSpacing: "1.3px", cursor: "pointer" }}
                  >
                    BLOQUEAR USUÁRIO
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setShowChatMenu(false);
                      setReportTarget(chatTarget);
                      setReportReason("");
                      setMessage("");
                    }}
                    style={{ width: "100%", height: "42px", border: "none", background: "transparent", color: "#c9b58a", textAlign: "left", padding: "0 12px", fontSize: "9px", letterSpacing: "1.3px", cursor: "pointer" }}
                  >
                    DENUNCIAR USUÁRIO
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setShowChatMenu(false);
                      setMessage("Suas conversas e dados de perfil seguem as configurações de privacidade da MOON.");
                    }}
                    style={{ width: "100%", height: "42px", border: "none", background: "transparent", color: "#c9b58a", textAlign: "left", padding: "0 12px", fontSize: "9px", letterSpacing: "1.3px", cursor: "pointer" }}
                  >
                    PRIVACIDADE
                  </button>
                </div>
              )}
            </div>
          </div>


          {chatIcebreaker && chatMessages.length === 0 && (
            <div
              style={{
                margin: "22px 0 4px",
                padding: "16px",
                border: "1px solid rgba(201,181,138,0.32)",
                background: "rgba(201,181,138,0.045)",
              }}
            >
              <div
                style={{
                  color: "#c9b58a",
                  fontSize: "8px",
                  letterSpacing: "1.8px",
                  marginBottom: "9px",
                }}
              >
                UMA IDEIA PRA COMEÇAR
              </div>
              <div
                style={{
                  color: "#f4ead7",
                  fontSize: "12px",
                  lineHeight: "1.6",
                  marginBottom: "5px",
                }}
              >
                Vocês dois têm <strong>{chatIcebreaker.connection}</strong> em comum.
              </div>
              <div
                style={{
                  color: "#f4ead7",
                  fontSize: "11px",
                  lineHeight: "1.6",
                  marginBottom: "12px",
                }}
              >
                {chatIcebreaker.question}
              </div>

              <button
                type="button"
                onClick={() => {
                  setChatText(chatIcebreaker.question || "");
                }}
                style={{
                  width: "100%",
                  minHeight: "38px",
                  border: "1px solid #c9b58a",
                  background: "transparent",
                  color: "#c9b58a",
                  fontSize: "9px",
                  letterSpacing: "1.5px",
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                USAR COMO MENSAGEM
              </button>
            </div>
          )}

          {threatWarning && (
            <div
              style={{
                marginBottom: "14px",
                border: "1px solid rgba(211,107,95,0.55)",
                background: "#120d0c",
                padding: "14px",
              }}
            >
              <div style={{ color: "#d36b5f", fontSize: "10px", letterSpacing: "1.4px", marginBottom: "8px" }}>
                ⚠️ ESSA MENSAGEM NÃO PODE SER ENVIADA.
              </div>
              <div style={{ color: "#9a817c", fontSize: "10px", lineHeight: "1.6", marginBottom: "12px" }}>
                Ameaças, chantagem e exposição de outras pessoas não são permitidas no MOON.
              </div>
              <button
                type="button"
                onClick={cancelThreatMessage}
                style={{ minHeight: "38px", border: "1px solid rgba(211,107,95,0.5)", background: "transparent", color: "#d36b5f", padding: "0 14px", fontSize: "9px", letterSpacing: "1px", cursor: "pointer" }}
              >
                EDITAR MENSAGEM
              </button>
            </div>
          )}

          {offensiveWarning && (
            <div
              style={{
                marginBottom: "14px",
                border: "1px solid rgba(201,181,138,0.45)",
                background: "#11100e",
                padding: "14px",
              }}
            >
              <div style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "1.4px", marginBottom: "8px" }}>
                ⚠️ ESSA MENSAGEM PODE SER OFENSIVA.
              </div>
              <div style={{ color: "#f4ead7", fontSize: "10px", lineHeight: "1.6", marginBottom: "12px" }}>
                Revise a mensagem antes de enviar. Você pode editar ou continuar mesmo assim.
              </div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={handleSendOffensiveMessage}
                  style={{ minHeight: "38px", border: "1px solid #c9b58a", background: "#15130f", color: "#c9b58a", padding: "0 14px", fontSize: "9px", letterSpacing: "1px", cursor: "pointer" }}
                >
                  ENVIAR MESMO ASSIM
                </button>
                <button
                  type="button"
                  onClick={() => { setOffensiveWarning(false); setOffensivePendingContent(""); setChatText(offensivePendingContent); }}
                  style={{ minHeight: "38px", border: "1px solid #292929", background: "transparent", color: "#f4ead7", padding: "0 14px", fontSize: "9px", letterSpacing: "1px", cursor: "pointer" }}
                >
                  EDITAR
                </button>
              </div>
            </div>
          )}

          <div
            ref={chatMessagesContainerRef}
            style={{
              flex: 1,
              minHeight: 0,
              height: "55vh",
              padding: "25px 0",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              overflowY: "auto",
            }}
          >
            {chatMessages.length === 0 ? (
              <div
                style={{
                  margin: "auto",
                  textAlign: "center",
                  color: "#f4ead7",
                  fontSize: "11px",
                  letterSpacing: "1px",
                }}
              >
                INÍCIO DA CONVERSA
              </div>
            ) : (
              [...new Map(chatMessages.map((message) => [message.id, message])).values()].map((chatMessage) => (
                <React.Fragment key={chatMessage.id}>
                  {chatUnreadDividerMessageId === chatMessage.id && (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        margin: "8px 0 2px",
                        color: "#c9b58a",
                        fontSize: "8px",
                        letterSpacing: "1.5px",
                        textTransform: "uppercase",
                      }}
                    >
                      <div style={{ flex: 1, height: "1px", background: "rgba(201,181,138,0.18)" }} />
                      <span>NOVAS MENSAGENS</span>
                      <div style={{ flex: 1, height: "1px", background: "rgba(201,181,138,0.18)" }} />
                    </div>
                  )}
                  <div
                  key={chatMessage.id}
                  id={`moon-chat-message-${chatMessage.id}`}
                  onClick={() => {
                    if (chatMessageClickTimerRef.current) {
                      window.clearTimeout(chatMessageClickTimerRef.current);
                      chatMessageClickTimerRef.current = null;
                      return;
                    }
                    chatMessageClickTimerRef.current = window.setTimeout(() => {
                      selectChatMessageForReply(chatMessage);
                      chatMessageClickTimerRef.current = null;
                    }, 230);
                  }}
                  onDoubleClick={(event) => {
                    event.stopPropagation();
                    if (chatMessageClickTimerRef.current) window.clearTimeout(chatMessageClickTimerRef.current);
                    chatMessageClickTimerRef.current = null;
                    toggleMoonMessageReaction(chatMessage);
                  }}
                  title={chatMessage.deleted_for_everyone ? undefined : "Toque duas vezes para reagir com 🌙 · clique para responder"}
                  style={{
                    alignSelf:
                      chatMessage.sender_id === currentUserId
                        ? "flex-end"
                        : "flex-start",
                    maxWidth: "75%",
                    padding: "11px 14px",
                    border:
                      chatMessage.sender_id === currentUserId
                        ? "1px solid #d8c69f"
                        : "1px solid #3a352d",
                    background:
                      chatMessage.sender_id === currentUserId
                        ? "#d6c08f"
                        : "#151515",
                    color:
                      chatMessage.sender_id === currentUserId
                        ? "#050505"
                        : "#f4ead7",
                    fontSize: "12px",
                    lineHeight: "1.5",
                    cursor: chatMessage.deleted_for_everyone ? "default" : "pointer",
                    transition: "transform 160ms ease, box-shadow 160ms ease, border-color 160ms ease",
                    boxShadow:
                      chatReplyToMessage?.id === chatMessage.id
                        ? "0 0 0 1px rgba(201,181,138,0.35), 0 8px 24px rgba(0,0,0,0.22)"
                        : "none",
                    transform:
                      chatReplyToMessage?.id === chatMessage.id
                        ? "translateY(-1px)"
                        : "translateY(0)",
                  }}
                >
                  {chatMessage.source_context === 'connection_reply' && chatMessage.source_story_id ? (
                    <div
                      style={{
                        marginBottom: '9px',
                        padding: '7px 9px',
                        borderLeft: '2px solid #c9b58a',
                        background: chatMessage.sender_id === currentUserId ? 'rgba(5,5,5,0.12)' : 'rgba(201,181,138,0.07)',
                      }}
                    >
                      <div style={{ fontSize: '8px', letterSpacing: '1px', color: chatMessage.sender_id === currentUserId ? '#3b3427' : '#c9b58a', marginBottom: '3px' }}>
                        RESPONDEU AO SEU STORY
                      </div>
                      <div style={{ fontSize: '9px', lineHeight: '1.35', opacity: 0.78 }}>Story da MOON</div>
                    </div>
                  ) : null}
                  {chatMessage.reply_to_message_id && (() => {
                    const repliedMessage = chatMessages.find(
                      (message) => message.id === chatMessage.reply_to_message_id
                    );

                    if (!repliedMessage) return null;

                    const repliedContent = repliedMessage.deleted_for_everyone
                      ? "Mensagem excluída."
                      : repliedMessage.message_type === "text"
                        ? repliedMessage.content || "Mensagem"
                        : repliedMessage.message_type === "image"
                          ? "Foto"
                          : repliedMessage.message_type === "video"
                            ? "Vídeo"
                            : repliedMessage.message_type === "audio"
                              ? "Áudio"
                              : repliedMessage.message_type === "location"
                                ? "Localização"
                                : "Mensagem";

                    return (
                      <div
                        onClick={(event) => {
                          event.stopPropagation();
                          const element = document.getElementById(
                            `moon-chat-message-${repliedMessage.id}`
                          );
                          element?.scrollIntoView({
                            behavior: "smooth",
                            block: "center",
                          });
                        }}
                        style={{
                          marginBottom: "9px",
                          padding: "7px 9px",
                          borderLeft: "2px solid #c9b58a",
                          background:
                            chatMessage.sender_id === currentUserId
                              ? "rgba(5,5,5,0.12)"
                              : "rgba(201,181,138,0.07)",
                          cursor: "pointer",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "8px",
                            letterSpacing: "1px",
                            color:
                              chatMessage.sender_id === currentUserId
                                ? "#3b3427"
                                : "#c9b58a",
                            marginBottom: "3px",
                          }}
                        >
                          {repliedMessage.sender_id === currentUserId
                            ? "VOCÊ"
                            : chatTarget?.name || "PERFIL"}
                        </div>
                        <div
                          style={{
                            fontSize: "9px",
                            lineHeight: "1.35",
                            opacity: 0.78,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {repliedContent}
                        </div>
                      </div>
                    );
                  })()}

                  {chatMessage.deleted_for_everyone ? (
                    <div style={{ fontStyle: "italic", opacity: 0.65 }}>
                      Mensagem excluída.
                    </div>
                  ) : chatMessage.message_type === "private_album" ? (
                    <button type="button" onClick={(event) => { event.stopPropagation(); openSharedPrivateAlbum(chatMessage); }} style={{ width: "250px", maxWidth: "65vw", padding: "0", border: "1px solid #c9b58a", background: "#090909", color: "#f4ead7", textAlign: "left", overflow: "hidden", cursor: "pointer" }}>
                      <div style={{ height: "112px", display: "grid", placeItems: "center", background: "radial-gradient(circle at center, #30291e 0%, #111 65%)", position: "relative" }}>
                        <div style={{ fontSize: "34px", filter: "blur(1.5px)", opacity: .7 }}>▧ ▧ ▧</div>
                        <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", backdropFilter: "blur(5px)", background: "rgba(0,0,0,.24)" }}><span style={{ border: "1px solid #c9b58a", borderRadius: "50%", width: "38px", height: "38px", display: "grid", placeItems: "center", color: "#c9b58a" }}><svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2.2" stroke="currentColor" strokeWidth="1.55"/><path d="M8 10V7.4a4 4 0 0 1 8 0V10" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round"/><circle cx="12" cy="15.3" r="1.1" fill="currentColor"/><path d="M12 16.4v1.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round"/></svg></span></div>
                      </div>
                      <div style={{ padding: "12px 14px" }}><div style={{ color: "#c9b58a", fontSize: "8px", letterSpacing: "1.5px", marginBottom: "5px" }}>MOON PRIVATE</div><div style={{ fontSize: "12px", fontWeight: 600 }}>{chatMessage.private_album_name || (chatMessage.content || "Álbum Private").replace("Álbum Private: ", "")}</div><div style={{ color: "#f4ead7", fontSize: "9px", marginTop: "5px" }}>{chatMessage.private_album_count ? `${chatMessage.private_album_count} mídias · ` : ""}TOQUE PARA REVELAR A GALERIA</div></div>
                    </button>
                  ) : chatMessage.message_type === "location" ? (
                    <div style={{ width: "min(300px, 70vw)" }}>
                      <div style={{ fontSize: "10px", letterSpacing: "1px", marginBottom: "8px" }}>
                        LOCALIZAÇÃO COMPARTILHADA
                      </div>
                      {chatMessage.latitude !== null && chatMessage.latitude !== undefined && chatMessage.longitude !== null && chatMessage.longitude !== undefined ? (
                        <>
                          <div
                            style={{
                              width: "100%",
                              height: "150px",
                              overflow: "hidden",
                              border: "1px solid rgba(201,181,138,0.22)",
                              background: "#101010",
                              marginBottom: "9px",
                            }}
                          >
                            <iframe
                              title="Prévia da localização compartilhada"
                              src={`https://www.google.com/maps?q=${chatMessage.latitude},${chatMessage.longitude}&output=embed`}
                              loading="lazy"
                              referrerPolicy="no-referrer-when-downgrade"
                              style={{ width: "100%", height: "100%", border: 0, display: "block" }}
                            />
                          </div>
                          <a
                            href={`https://www.google.com/maps?q=${chatMessage.latitude},${chatMessage.longitude}`}
                            target="_blank"
                            rel="noreferrer"
                            style={{ color: "#c9b58a", textDecoration: "none", fontSize: "9px", letterSpacing: "1.4px" }}
                          >
                            ABRIR NO MAPA ↗
                          </a>
                        </>
                      ) : (
                        <div style={{ fontSize: "10px", opacity: 0.7 }}>Localização indisponível.</div>
                      )}
                    </div>
                  ) : chatMessage.message_type === "audio" ? (
                    <div style={{ minWidth: "220px", maxWidth: "100%" }}>
                      <div style={{ fontSize: "9px", letterSpacing: "1px", marginBottom: "7px", opacity: 0.75 }}>
                        {chatMessage.media_expired ? "ÁUDIO EXPIRADO" : "ÁUDIO"}
                      </div>
                      {chatMessage.media_expired ? (
                        <div style={{ fontSize: "10px", opacity: 0.7 }}>Este áudio não está mais disponível.</div>
                      ) : chatMessage.media_signed_url ? (
                        <audio src={captureShieldActive ? undefined : chatMessage.media_signed_url} controls preload="metadata" style={{ width: "100%", maxWidth: "280px" }} onContextMenu={(event) => event.preventDefault()} />
                      ) : (
                        <div style={{ fontSize: "10px", opacity: 0.7 }}>Carregando áudio...</div>
                      )}
                    </div>
                  ) : chatMessage.message_type === "image" || chatMessage.message_type === "video" ? (
                    <div>
                      <div style={{ fontSize: "10px", letterSpacing: "1px", marginBottom: "8px", opacity: 0.8 }}>
                        {chatMessage.media_expired ? "MÍDIA EXPIRADA" : chatMessage.message_type === "video" ? "VÍDEO TEMPORÁRIO" : "FOTO TEMPORÁRIA"}
                      </div>
                      {chatMessage.media_expired ? (
                        <div style={{ fontSize: "10px", opacity: 0.7 }}>Esta mídia não está mais disponível.</div>
                      ) : chatMessage.media_signed_url ? (
                        chatMessage.sender_id !== currentUserId &&
                        chatMessage.is_intimate &&
                        intimateContentPreference === "block" ? (
                          <div style={{ width: "260px", maxWidth: "100%", padding: "22px 18px", border: "1px solid #292929", background: "#101010", textAlign: "center" }}>
                            <div style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "1.3px", marginBottom: "8px" }}>
                              CONTEÚDO ÍNTIMO BLOQUEADO
                            </div>
                            <div style={{ color: "#f4ead7", fontSize: "9px", lineHeight: "1.5" }}>
                              Você escolheu não receber conteúdo íntimo.
                            </div>
                          </div>
                        ) : chatMessage.message_type === "image" &&
                          chatMessage.sender_id !== currentUserId &&
                          dismissedIntimateMessageIds.includes(chatMessage.id) ? (
                          <div style={{ width: "260px", maxWidth: "100%", padding: "22px 18px", border: "1px solid #292929", background: "#101010", textAlign: "center" }}>
                            <div style={{ color: "#f4ead7", fontSize: "10px", letterSpacing: "1.2px", marginBottom: "8px" }}>
                              FOTO NÃO VISUALIZADA
                            </div>
                            <div style={{ color: "#f4ead7", fontSize: "9px", lineHeight: "1.5" }}>
                              Você escolheu não visualizar esta foto temporária.
                            </div>
                          </div>
                        ) : chatMessage.sender_id !== currentUserId &&
                          chatMessage.is_intimate &&
                          intimateContentPreference === "confirm" &&
                          !chatRevealedPhotoIds.includes(chatMessage.id) &&
                          !dismissedIntimateMessageIds.includes(chatMessage.id) ? (
                          <div style={{ width: "260px", maxWidth: "100%", padding: "22px 18px", border: "1px solid rgba(201,181,138,0.35)", background: "#101010", textAlign: "center" }}>
                            <div style={{ color: "#c9b58a", fontSize: "11px", letterSpacing: "1.2px", marginBottom: "8px" }}>
                              🔒 CONTEÚDO ÍNTIMO
                            </div>
                            <div style={{ color: "#f4ead7", fontSize: "9px", lineHeight: "1.5", marginBottom: "16px" }}>
                              Esta mídia foi marcada como conteúdo íntimo. Você quer visualizar?
                            </div>
                            <div style={{ display: "flex", gap: "8px" }}>
                              <button type="button" onClick={() => setChatRevealedPhotoIds((ids) => ids.includes(chatMessage.id) ? ids : [...ids, chatMessage.id])} style={{ flex: 1, minHeight: "34px", border: "1px solid #c9b58a", background: "#15130f", color: "#c9b58a", fontSize: "9px", letterSpacing: "1.1px", cursor: "pointer" }}>VER</button>
                              <button type="button" onClick={() => setDismissedIntimateMessageIds((ids) => ids.includes(chatMessage.id) ? ids : [...ids, chatMessage.id])} style={{ flex: 1, minHeight: "34px", border: "1px solid #292929", background: "transparent", color: "#f4ead7", fontSize: "9px", letterSpacing: "1.1px", cursor: "pointer" }}>NÃO VER</button>
                            </div>
                          </div>
                        ) : chatMessage.message_type === "image" &&
                        chatMessage.sender_id !== currentUserId &&
                        chatPhotoConfirmationEnabled &&
                        !chatRevealedPhotoIds.includes(chatMessage.id) ? (
                          <div style={{ width: "260px", maxWidth: "100%" }}>
                            <div
                              style={{
                                position: "relative",
                                width: "100%",
                                height: "260px",
                                overflow: "hidden",
                                background: "#101010",
                                border: "1px solid #292929",
                              }}
                            >
                              <img
                                src={captureShieldActive ? undefined : chatMessage.media_signed_url}
                                alt="Foto recebida"
                                {...protectedMediaProps}
                                style={{
                                  display: "block",
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                  filter: "blur(18px)",
                                  transform: "scale(1.08)",
                                  opacity: captureShieldActive ? 0 : 0.72,
                                }}
                              />
                              <div
                                style={{
                                  position: "absolute",
                                  inset: 0,
                                  display: "flex",
                                  flexDirection: "column",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  padding: "20px",
                                  textAlign: "center",
                                  background: "rgba(5,5,5,0.42)",
                                }}
                              >
                                <div style={{ color: "#f4ead7", fontSize: "12px", letterSpacing: "1px", marginBottom: "7px" }}>
                                  Foto recebida
                                </div>
                                <div style={{ color: "#f4ead7", fontSize: "10px", lineHeight: "1.5", marginBottom: "16px" }}>
                                  Esta foto está oculta.
                                </div>
                                <div style={{ display: "flex", gap: "8px", width: "100%", maxWidth: "210px" }}>
                                  <button
                                    type="button"
                                    onClick={() => setChatRevealedPhotoIds((currentIds) => currentIds.includes(chatMessage.id) ? currentIds : [...currentIds, chatMessage.id])}
                                    style={{
                                      flex: 1,
                                      minHeight: "34px",
                                      border: "1px solid #c9b58a",
                                      background: "#15130f",
                                      color: "#c9b58a",
                                      fontSize: "9px",
                                      letterSpacing: "1.2px",
                                      cursor: "pointer",
                                    }}
                                  >
                                    VER
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setDismissedIntimateMessageIds((currentIds) =>
                                      currentIds.includes(chatMessage.id)
                                        ? currentIds
                                        : [...currentIds, chatMessage.id]
                                    )}
                                    style={{
                                      flex: 1,
                                      minHeight: "34px",
                                      border: "1px solid #292929",
                                      background: "rgba(0,0,0,0.3)",
                                      color: "#f4ead7",
                                      fontSize: "9px",
                                      letterSpacing: "1.2px",
                                      cursor: "pointer",
                                    }}
                                  >
                                    NÃO VER
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : chatMessage.message_type === "video" ? (
                          <video
                            src={captureShieldActive ? undefined : chatMessage.media_signed_url}
                            controls
                            playsInline
                            {...protectedMediaProps}
                            style={{ display: "block", maxWidth: "260px", maxHeight: "360px", width: "100%" }}
                          />
                        ) : (
                          <img
                            src={captureShieldActive ? undefined : chatMessage.media_signed_url}
                            alt="Mídia temporária"
                            {...protectedMediaProps}
                            style={{ display: "block", maxWidth: "260px", maxHeight: "360px", width: "100%", objectFit: "cover" }}
                          />
                        )
                      ) : (
                        <div style={{ fontSize: "10px", opacity: 0.7 }}>Não foi possível carregar a mídia.</div>
                      )}
                    </div>
                  ) : (
                    <div>{chatMessage.content}</div>
                  )}
                  {chatMessage.sender_id !== currentUserId &&
                    !chatMessage.deleted_for_everyone &&
                    chatMessage.message_type === "text" &&
                    messageMayBeThreatening(chatMessage.content) &&
                    !dismissedThreatMessageIds.includes(chatMessage.id) && (
                    <div style={{ marginTop: "10px", paddingTop: "10px", borderTop: "1px solid rgba(211,107,95,0.28)" }}>
                      <div style={{ color: "#d36b5f", fontSize: "9px", letterSpacing: "1px", lineHeight: "1.5", marginBottom: "7px" }}>
                        ⚠️ ISSO ACONTECEU COM VOCÊ?
                      </div>
                      <div style={{ color: "#f4ead7", fontSize: "9px", lineHeight: "1.5", marginBottom: "9px" }}>
                        Ameaças, chantagem e exposição são tratadas como questões de segurança no MOON.
                      </div>
                      <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                        <button type="button" onClick={() => {
                          openContextualOffensiveReport(chatMessage.id, "Me senti ameaçado");
                        }} style={{ minHeight: "32px", border: "1px solid rgba(211,107,95,0.45)", background: "transparent", color: "#d36b5f", padding: "0 10px", fontSize: "8px", letterSpacing: "0.8px", cursor: "pointer" }}>
                          DENUNCIAR
                        </button>
                        <button type="button" onClick={() => dismissThreatMessageWarning(chatMessage.id)} style={{ minHeight: "32px", border: "1px solid #292929", background: "transparent", color: "#f4ead7", padding: "0 10px", fontSize: "8px", letterSpacing: "0.8px", cursor: "pointer" }}>
                          IGNORAR
                        </button>
                      </div>
                    </div>
                  )}

                  {chatMessage.sender_id !== currentUserId &&
                    !chatMessage.deleted_for_everyone &&
                    chatMessage.message_type === "text" &&
                    messageMayBeOffensive(chatMessage.content) &&
                    !dismissedOffensiveMessageIds.includes(chatMessage.id) && (
                    <div
                      style={{
                        marginTop: "10px",
                        paddingTop: "10px",
                        borderTop: "1px solid rgba(201,181,138,0.18)",
                      }}
                    >
                      <div
                        style={{
                          color: "#c9b58a",
                          fontSize: "9px",
                          letterSpacing: "1px",
                          lineHeight: "1.5",
                          marginBottom: "8px",
                        }}
                      >
                        ⚠️ ESSA MENSAGEM TE INCOMODOU?
                      </div>
                      <div
                        style={{
                          color: "#f4ead7",
                          fontSize: "9px",
                          lineHeight: "1.5",
                          marginBottom: "9px",
                        }}
                      >
                        Conte pra gente o que aconteceu.
                      </div>
                      <div style={{ display: "grid", gap: "5px" }}>
                        {[
                          "Fui ofendido",
                          "Fui assediado",
                          "Fui humilhado",
                          "Recebi algo que não queria",
                          "Me senti ameaçado",
                          "Outro",
                        ].map((reason) => (
                          <button
                            key={`${chatMessage.id}-${reason}`}
                            type="button"
                            onClick={() => {
                              openContextualOffensiveReport(chatMessage.id, reason);
                            }}
                            style={{
                              minHeight: "30px",
                              border: "1px solid #292929",
                              background: "transparent",
                              color: "#f4ead7",
                              textAlign: "left",
                              padding: "0 8px",
                              fontSize: "8px",
                              letterSpacing: "0.6px",
                              cursor: "pointer",
                            }}
                          >
                            {reason}
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => dismissOffensiveMessageWarning(chatMessage.id)}
                          style={{
                            minHeight: "30px",
                            border: "1px solid #292929",
                            background: "transparent",
                            color: "#f4ead7",
                            fontSize: "8px",
                            letterSpacing: "0.8px",
                            cursor: "pointer",
                          }}
                        >
                          FOI ENGANO
                        </button>
                      </div>
                    </div>
                  )}

                  {(() => {
                    const messageReactions = chatMessageReactions.filter((reaction) => reaction.message_id === chatMessage.id && reaction.reaction === "moon");
                    if (!messageReactions.length) return null;
                    const reactedByMe = messageReactions.some((reaction) => reaction.user_id === currentUserId);
                    return (
                      <button type="button" onClick={(event) => { event.stopPropagation(); toggleMoonMessageReaction(chatMessage); }} title="Remover sua reação" style={{ display: "inline-flex", alignItems: "center", gap: "5px", marginTop: "7px", padding: "3px 8px", border: reactedByMe ? "1px solid #c9b58a" : "1px solid #39352e", borderRadius: "999px", background: reactedByMe ? "rgba(201,181,138,.18)" : "rgba(0,0,0,.24)", color: "#f4ead7", fontSize: "11px", cursor: "pointer" }}>
                        🌙 <span style={{ fontSize: "9px" }}>{messageReactions.length}</span>
                      </button>
                    );
                  })()}
                  {chatMessage.sender_id === currentUserId && (
                    <div
                      style={{
                        marginTop: "5px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "flex-end",
                        gap: "8px",
                      }}
                    >
                      {!chatMessage.deleted_for_everyone && (
                        <button
                          type="button"
                          onClick={() =>
                            handleDeleteMessageForEveryone(chatMessage.id)
                          }
                          style={{
                            border: "none",
                            background: "transparent",
                            color: "#050505",
                            padding: 0,
                            fontSize: "9px",
                            letterSpacing: "0.5px",
                            cursor: "pointer",
                            textTransform: "uppercase",
                          }}
                        >
                          EXCLUIR
                        </button>
                      )}
                      {!chatMessage.deleted_for_everyone && (
                        <div
                          style={{
                            fontSize: "9px",
                            letterSpacing: "0.5px",
                            opacity: 0.7,
                          }}
                        >
                          {chatMessage.read_at ? "✓✓" : "✓"}
                        </div>
                      )}
                    </div>
                  )}
                  </div>
                </React.Fragment>
              ))
            )}
            <div
              ref={chatMessagesBottomRef}
              style={{
                height: "1px",
                flexShrink: 0,
              }}
            />
          </div>

          {abusiveRestrictionUntil && abusiveRestrictionUntil > Date.now() && (
            <div
              style={{
                margin: "0 0 12px",
                padding: "14px 16px",
                border: "1px solid rgba(211,107,95,0.35)",
                background: "rgba(211,107,95,0.035)",
              }}
            >
              <div
                style={{
                  color: "#d36b5f",
                  fontSize: "9px",
                  letterSpacing: "1.5px",
                  marginBottom: "7px",
                }}
              >
                RESTRIÇÃO TEMPORÁRIA
              </div>
              <div
                style={{
                  color: "#f4ead7",
                  fontSize: "10px",
                  lineHeight: "1.5",
                }}
              >
                {getAbusiveRestrictionMessage()}
              </div>
            </div>
          )}

          {chatFollowUpSuggestion && chatMessages.length >= 4 && (
            <div
              style={{
                margin: "0 0 12px",
                padding: "14px 16px",
                border: "1px solid rgba(201,181,138,0.25)",
                background: "rgba(201,181,138,0.035)",
              }}
            >
              <div
                style={{
                  color: "#c9b58a",
                  fontSize: "8px",
                  letterSpacing: "1.7px",
                  marginBottom: "8px",
                }}
              >
                UMA IDEIA PRA CONTINUAR
              </div>
              <div
                style={{
                  color: "#f4ead7",
                  fontSize: "11px",
                  lineHeight: "1.6",
                  marginBottom: "11px",
                }}
              >
                {chatFollowUpSuggestion.question}
              </div>
              <button
                type="button"
                onClick={() => {
                  setChatText(chatFollowUpSuggestion.question || "");
                }}
                style={{
                  width: "100%",
                  minHeight: "36px",
                  border: "1px solid #292929",
                  background: "transparent",
                  color: "#c9b58a",
                  fontSize: "9px",
                  letterSpacing: "1.4px",
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                USAR COMO MENSAGEM
              </button>
            </div>
          )}

          {chatDeepSuggestion && chatMessages.length >= 8 && (
            <div
              style={{
                margin: "0 0 12px",
                padding: "14px 16px",
                border: "1px solid rgba(201,181,138,0.18)",
                background: "rgba(201,181,138,0.02)",
              }}
            >
              <div
                style={{
                  color: "#c9b58a",
                  fontSize: "8px",
                  letterSpacing: "1.7px",
                  marginBottom: "8px",
                }}
              >
                E AGORA?
              </div>
              <div
                style={{
                  color: "#f4ead7",
                  fontSize: "11px",
                  lineHeight: "1.6",
                  marginBottom: "11px",
                }}
              >
                {chatDeepSuggestion.question}
              </div>
              <button
                type="button"
                onClick={() => {
                  setChatText(chatDeepSuggestion.question || "");
                }}
                style={{
                  width: "100%",
                  minHeight: "36px",
                  border: "1px solid #292929",
                  background: "transparent",
                  color: "#c9b58a",
                  fontSize: "9px",
                  letterSpacing: "1.4px",
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                USAR COMO MENSAGEM
              </button>
            </div>
          )}

          {chatTyping && (
            <div
              style={{
                minHeight: "16px",
                paddingTop: "8px",
                color: "#c9b58a",
                fontSize: "10px",
                letterSpacing: "1px",
                textTransform: "uppercase",
              }}
            >
              Digitando...
            </div>
          )}

          {chatConversation?.ended_by_interest_at ? (
            <div
              style={{
                marginBottom: "10px",
                padding: "11px 12px",
                border: "1px solid rgba(201,181,138,0.28)",
                background: "#101010",
                color: "#c9b58a",
                fontSize: "9px",
                letterSpacing: "1px",
                lineHeight: "1.5",
                textAlign: "center",
              }}
            >
              CONVERSA ENCERRADA · NOVAS MENSAGENS DESATIVADAS
            </div>
          ) : (
            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "8px" }}>
              <button type="button" onClick={handleChatRefusal} style={{ minHeight: "30px", border: "1px solid #292929", background: "transparent", color: "#f4ead7", padding: "0 10px", fontSize: "8px", letterSpacing: "1px", cursor: "pointer" }}>
                NÃO TENHO INTERESSE
              </button>
            </div>
          )}

          {chatReplyToMessage && (
            <div
              style={{
                marginBottom: "10px",
                padding: "10px 12px",
                border: "1px solid #292929",
                borderLeft: "2px solid #c9b58a",
                background: "#101010",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                animation: "moonReplyPreviewIn 180ms ease-out",
              }}
            >
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    color: "#c9b58a",
                    fontSize: "8px",
                    letterSpacing: "1.2px",
                    marginBottom: "4px",
                  }}
                >
                  RESPONDENDO A{" "}
                  {chatReplyToMessage.sender_id === currentUserId
                    ? "VOCÊ"
                    : chatTarget?.name || "PERFIL"}
                </div>
                <div
                  style={{
                    color: "#f4ead7",
                    fontSize: "10px",
                    lineHeight: "1.4",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {chatReplyToMessage.message_type === "text"
                    ? chatReplyToMessage.content || "Mensagem"
                    : chatReplyToMessage.message_type === "image"
                      ? "Foto"
                      : chatReplyToMessage.message_type === "video"
                        ? "Vídeo"
                        : chatReplyToMessage.message_type === "audio"
                          ? "Áudio"
                          : chatReplyToMessage.message_type === "location"
                            ? "Localização"
                            : "Mensagem"}
                </div>
              </div>

              <button
                type="button"
                onClick={cancelChatReply}
                aria-label="Cancelar resposta"
                title="Cancelar resposta"
                style={{
                  width: "28px",
                  height: "28px",
                  border: "1px solid #292929",
                  background: "transparent",
                  color: "#f4ead7",
                  cursor: "pointer",
                  fontSize: "15px",
                  lineHeight: 1,
                  flexShrink: 0,
                }}
              >
                ×
              </button>
            </div>
          )}

          <style>{`
            @keyframes moonReplyPreviewIn {
              from {
                opacity: 0;
                transform: translateY(5px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
          `}</style>

          <form
            onSubmit={handleSendMessage}
            style={{
              display: "flex",
              gap: "8px",
              borderTop: "1px solid #202020",
              paddingTop: "18px",
              position: "relative",
            }}
          >
            <input
              ref={chatMediaInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleChatMediaChange}
              style={{ display: "none" }}
            />
            <input
              ref={chatGalleryInputRef}
              type="file"
              accept="image/*,video/*"
              onChange={handleChatMediaChange}
              style={{ display: "none" }}
            />
            <input
              ref={chatVideoInputRef}
              type="file"
              accept="video/*"
              capture="environment"
              onChange={handleChatMediaChange}
              style={{ display: "none" }}
            />

            <div style={{ position: "relative", flexShrink: 0 }}>
              <button
                type="button"
                onClick={() => setShowChatAttachMenu((value) => !value)}
                disabled={chatMediaLoading || Boolean(chatConversation?.ended_by_interest_at)}
                aria-label="Anexar conteúdo"
                style={{
                  width: "48px",
                  height: "48px",
                  border: "1px solid #292929",
                  background: "transparent",
                  color: "#c9b58a",
                  cursor: chatMediaLoading || chatConversation?.ended_by_interest_at ? "not-allowed" : "pointer",
                  fontSize: "22px",
                  opacity: chatMediaLoading || chatConversation?.ended_by_interest_at ? 0.45 : 1,
                }}
              >
                +
              </button>

              {showChatAttachMenu && (
                <div
                  style={{
                    position: "absolute",
                    bottom: "56px",
                    left: 0,
                    width: "190px",
                    background: "#0b0b0b",
                    border: "1px solid #292929",
                    boxShadow: "0 18px 45px rgba(0,0,0,0.55)",
                    zIndex: 80,
                    padding: "6px",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setChatMediaIntimate((value) => !value)}
                    style={{ width: "100%", minHeight: "40px", border: chatMediaIntimate ? "1px solid #c9b58a" : "1px solid #292929", background: chatMediaIntimate ? "#15130f" : "transparent", color: chatMediaIntimate ? "#c9b58a" : "#77736b", textAlign: "left", padding: "0 12px", fontSize: "9px", letterSpacing: "1.2px", cursor: "pointer" }}
                  >
                    {chatMediaIntimate ? "✓ CONTEÚDO ÍNTIMO" : "MARCAR COMO ÍNTIMO"}
                  </button>
                  <button type="button" onClick={() => openChatMediaPicker("camera")} style={{ width: "100%", height: "40px", border: "none", background: "transparent", color: "#c9b58a", textAlign: "left", padding: "0 12px", fontSize: "9px", letterSpacing: "1.2px", cursor: "pointer" }}>
                    CÂMERA · FOTO
                  </button>
                  <button type="button" onClick={() => openChatMediaPicker("gallery")} style={{ width: "100%", height: "40px", border: "none", background: "transparent", color: "#c9b58a", textAlign: "left", padding: "0 12px", fontSize: "9px", letterSpacing: "1.2px", cursor: "pointer" }}>
                    GALERIA · FOTO
                  </button>
                  <button type="button" onClick={() => openChatMediaPicker("video")} style={{ width: "100%", height: "40px", border: "none", background: "transparent", color: "#c9b58a", textAlign: "left", padding: "0 12px", fontSize: "9px", letterSpacing: "1.2px", cursor: "pointer" }}>
                    VÍDEO TEMPORÁRIO
                  </button>
                  <button type="button" onClick={handleSendLocation} style={{ width: "100%", height: "40px", border: "none", background: "transparent", color: "#c9b58a", textAlign: "left", padding: "0 12px", fontSize: "9px", letterSpacing: "1.2px", cursor: "pointer" }}>
                    ENVIAR LOCALIZAÇÃO
                  </button>
                </div>
              )}
            </div>

            <input
              type="text"
              value={chatText}
              onChange={(event) => {
                const value = event.target.value;
                setChatText(value);

                if (chatTypingTimeoutRef.current) {
                  clearTimeout(chatTypingTimeoutRef.current);
                  chatTypingTimeoutRef.current = null;
                }

                const channel = chatRealtimeChannelRef.current;
                const canBroadcastTyping =
                  Boolean(channel) &&
                  Boolean(currentUserId) &&
                  chatChannelReadyRef.current;

                if (canBroadcastTyping) {
                  channel.send({
                    type: "broadcast",
                    event: "typing",
                    payload: {
                      userId: currentUserId,
                      isTyping: Boolean(value.trim()),
                    },
                  });
                }

                if (value.trim()) {
                  chatTypingTimeoutRef.current = setTimeout(() => {
                    const activeChannel = chatRealtimeChannelRef.current;

                    if (
                      activeChannel &&
                      currentUserId &&
                      chatChannelReadyRef.current
                    ) {
                      activeChannel.send({
                        type: "broadcast",
                        event: "typing",
                        payload: {
                          userId: currentUserId,
                          isTyping: false,
                        },
                      });
                    }

                    chatTypingTimeoutRef.current = null;
                  }, 1200);
                }
              }}
              placeholder={chatConversation?.ended_by_interest_at ? "CONVERSA ENCERRADA" : chatBlocked ? "ESTA CONTA ESTÁ INDISPONÍVEL" : abusiveRestrictionUntil && abusiveRestrictionUntil > Date.now() ? "Abordagem temporariamente restrita" : "Escreva uma mensagem..."}
              disabled={chatBlocked || Boolean(chatConversation?.ended_by_interest_at) || Boolean(abusiveRestrictionUntil && abusiveRestrictionUntil > Date.now())}
              style={{
                flex: 1,
                height: "48px",
                padding: "0 14px",
                border: "1px solid #292929",
                background: "#0b0b0b",
                color: "#f4ead7",
                outline: "none",
              }}
            />

            <button
              type="submit"
              disabled={!chatText.trim() || chatTextSending || Boolean(chatConversation?.ended_by_interest_at) || Boolean(abusiveRestrictionUntil && abusiveRestrictionUntil > Date.now())}
              style={{
                width: "58px",
                height: "48px",
                border: "1px solid #c9b58a",
                background: "transparent",
                color: "#f4ead7",
                cursor: chatText.trim() && !chatTextSending
                  ? "pointer"
                  : "not-allowed",
                opacity: chatText.trim() && !chatTextSending
                  ? 1
                  : 0.45,
                fontSize: "18px",
              }}
            >
              ↑
            </button>
          </form>

          {message && (
            <p
              style={{
                textAlign: "center",
                color: "#c9b58a",
                fontSize: "11px",
                marginTop: "15px",
              }}
            >
              {message}
            </p>
          )}
        </section>
      )}

      {/* DISCOVERY */}

          {selectedProfile && (
            <div
              onClick={() => setSelectedProfile(null)}
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 900,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "20px",
                background: "rgba(0,0,0,0.88)",
                backdropFilter: "blur(10px)",
                overflowY: "auto",
              }}
            >
              <div
                onClick={(event) => event.stopPropagation()}
                style={{
                  width: "100%",
                  maxWidth: "560px",
                  maxHeight: "90vh",
                  overflowY: "auto",
                  background: "#080808",
                  border: "1px solid #292929",
                  borderRadius: "22px",
                  padding: "18px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    {selectedProfileFromMap && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedProfile(null);
                          setSelectedProfileFromMap(false);
                          setScreen("map");
                        }}
                        style={{ height: "30px", padding: "0 10px", border: "1px solid #c9b58a", background: "transparent", color: "#c9b58a", fontSize: "8px", letterSpacing: "1.2px", cursor: "pointer" }}
                      >
                        VOLTAR AO MAPA
                      </button>
                    )}
                    <div style={{ color: "#f4ead7", fontSize: "9px", letterSpacing: "2px" }}>PERFIL MOON</div>
                  </div>
                  <div style={{ display: "flex", gap: "7px", alignItems: "center" }}>
                    <button
                      type="button"
                      onClick={() => { setShowSelectedProfileMenu(false); setSelectedProfile(null); }}
                      style={{ width: "34px", height: "34px", border: "1px solid #292929", background: "transparent", color: "#c9b58a", cursor: "pointer", fontSize: "15px" }}
                    >
                      ×
                    </button>
                  </div>
                </div>

                {selectedProfileLoading ? (
                  <MoonSkeleton rows={2} />
                ) : (
                  <>
                    {selectedProfilePhotos.length > 0 ? (
                      <div style={{ display: "grid", gridTemplateColumns: selectedProfilePhotos.length === 1 ? "1fr" : "repeat(2, 1fr)", gap: "6px", marginBottom: "18px" }}>
                        {selectedProfilePhotos.map((photo) => (
                          <img
                            key={photo.id}
                            src={captureShieldActive ? undefined : photo.publicUrl}
                            alt={selectedProfile.name || "Perfil MOON"}
                            {...protectedMediaProps}
                            style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover", display: "block" }}
                          />
                        ))}
                      </div>
                    ) : selectedProfile.photoUrl ? (
                      <div style={{ marginBottom: "18px" }}>
                        <img
                          src={captureShieldActive ? undefined : selectedProfile.photoUrl}
                          alt={selectedProfile.name || "Perfil MOON"}
                          {...protectedMediaProps}
                          style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover", display: "block" }}
                        />
                      </div>
                    ) : null}

                    <div style={{ marginBottom: "18px" }}>
                      <h2 style={{ margin: 0, color: "#f4ead7", fontSize: "24px", fontWeight: "400", letterSpacing: "1px" }}>
                        {selectedProfile.name || "Sem nome"}{selectedProfile.birth_date ? `, ${calculateAge(selectedProfile.birth_date)}` : ""}
                      </h2>
                      <div style={{ color: "#c9b58a", fontSize: "9px", letterSpacing: "1.5px", marginTop: "7px" }}>
                        {getOnlineStatus(selectedProfile.last_active_at) || "OFFLINE"}
                        {selectedProfile.distance_km !== undefined && selectedProfile.distance_km !== null ? ` · ${formatDistance(selectedProfile.distance_km)}` : ""}
                      </div>
                    </div>



                    {selectedProfile.id !== currentUserId && (
                      <div style={{ marginBottom: "18px" }}>
                        <button type="button" disabled={followActionLoading} onClick={() => toggleFollowProfile(selectedProfile)} style={{
                          width: "100%", minHeight: "44px", marginBottom: "12px",
                          border: "1px solid #c9b58a", borderRadius: "10px",
                          background: followStates[selectedProfile.id] ? "transparent" : "linear-gradient(135deg,#d6bf96,#b89a68)",
                          color: followStates[selectedProfile.id] ? "#c9b58a" : "#090807",
                          fontSize: "10px", fontWeight: 700, letterSpacing: "1.8px",
                          cursor: followActionLoading ? "wait" : "pointer", opacity: followActionLoading ? 0.65 : 1,
                        }}>
                          {followActionLoading ? "ATUALIZANDO..." : followStates[selectedProfile.id] ? "✓ SEGUINDO" : "+ SEGUIR"}
                        </button>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "12px" }}>
                          <button type="button" onClick={() => { handleLike(selectedProfile.id, selectedProfile); setLikedDiscoveryProfileIds((current) => current.includes(selectedProfile.id) ? current : [...current, selectedProfile.id]); }} style={{ minHeight: "44px", border: "1px solid #c9b58a", borderRadius: "10px", background: likedDiscoveryProfileIds.includes(selectedProfile.id) ? "rgba(201,181,138,.18)" : "transparent", color: "#c9b58a", fontSize: "10px", fontWeight: 700, letterSpacing: "1.5px", cursor: "pointer" }}>
                          {likedDiscoveryProfileIds.includes(selectedProfile.id) ? "♥ CURTIDO" : "♡ CURTIR"}
                        </button>
                        <button type="button" onClick={() => { const profileToMessage = selectedProfile; setSelectedProfile(null); handleChat(profileToMessage, "conversations"); }} style={{ minHeight: "44px", border: "1px solid #28251f", borderRadius: "10px", background: "#171717", color: "#f4ead7", fontSize: "10px", fontWeight: 700, letterSpacing: "1.5px", cursor: "pointer" }}>
                          ✉ MENSAGEM
                        </button>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                          <button type="button" onClick={() => openFollowList(selectedProfile, "followers")} style={{ minHeight: "58px", border: "1px solid #28251f", borderRadius: "8px", background: "#0b0b0b", color: "#f4ead7", cursor: "pointer" }}>
                            <strong style={{ display: "block", color: "#c9b58a", fontSize: "18px", fontWeight: 500 }}>{followCounts[selectedProfile.id]?.followers ?? "·"}</strong>
                            <span style={{ display: "block", marginTop: "4px", color: "#f4ead7", fontSize: "9px", letterSpacing: "1.4px" }}>SEGUIDORES</span>
                          </button>
                          <button type="button" onClick={() => openFollowList(selectedProfile, "following")} style={{ minHeight: "58px", border: "1px solid #28251f", borderRadius: "8px", background: "#0b0b0b", color: "#f4ead7", cursor: "pointer" }}>
                            <strong style={{ display: "block", color: "#c9b58a", fontSize: "18px", fontWeight: 500 }}>{followCounts[selectedProfile.id]?.following ?? "·"}</strong>
                            <span style={{ display: "block", marginTop: "4px", color: "#f4ead7", fontSize: "9px", letterSpacing: "1.4px" }}>SEGUINDO</span>
                          </button>
                        </div>
                      </div>
                    )}

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px", marginBottom: "18px" }}>
                      {selectedProfile.gender && <div style={{ background: "#0b0b0b", padding: "14px", border: "1px solid #202020" }}><span style={{ display: "block", color: "#c9b58a", fontSize: "9px", letterSpacing: "1.5px", marginBottom: "5px" }}>IDENTIDADE</span><span style={{ color: "#e9dfcd", fontSize: "12px" }}>{selectedProfile.gender}</span></div>}
                      {selectedProfile.sexuality && <div style={{ background: "#0b0b0b", padding: "14px", border: "1px solid #202020" }}><span style={{ display: "block", color: "#c9b58a", fontSize: "9px", letterSpacing: "1.5px", marginBottom: "5px" }}>SEXUALIDADE</span><span style={{ color: "#e9dfcd", fontSize: "12px" }}>{selectedProfile.sexuality}</span></div>}
                      {selectedProfile.position && <div style={{ background: "#0b0b0b", padding: "14px", border: "1px solid #202020" }}><span style={{ display: "block", color: "#c9b58a", fontSize: "9px", letterSpacing: "1.5px", marginBottom: "5px" }}>POSIÇÃO</span><span style={{ color: "#e9dfcd", fontSize: "12px" }}>{selectedProfile.position}</span></div>}
                      {selectedProfile.availability && <div style={{ background: "#0b0b0b", padding: "14px", border: "1px solid #202020" }}><span style={{ display: "block", color: "#c9b58a", fontSize: "9px", letterSpacing: "1.5px", marginBottom: "5px" }}>DISPONIBILIDADE</span><span style={{ color: "#e9dfcd", fontSize: "12px" }}>{selectedProfile.availability}</span></div>}
                      {selectedProfile.profession && <div style={{ background: "#0b0b0b", padding: "14px", border: "1px solid #202020" }}><span style={{ display: "block", color: "#c9b58a", fontSize: "9px", letterSpacing: "1.5px", marginBottom: "5px" }}>PROFISSÃO</span><span style={{ color: "#e9dfcd", fontSize: "12px" }}>{selectedProfile.profession}</span></div>}
                      {selectedProfile.education && <div style={{ background: "#0b0b0b", padding: "14px", border: "1px solid #202020" }}><span style={{ display: "block", color: "#c9b58a", fontSize: "9px", letterSpacing: "1.5px", marginBottom: "5px" }}>EDUCAÇÃO / ESTUDOS</span><span style={{ color: "#e9dfcd", fontSize: "12px" }}>{selectedProfile.education}</span></div>}
                    </div>

                    {[
                      { label: "INTENÇÃO", value: selectedProfile.intention },
                      { label: "VÍCIOS / HÁBITOS", value: selectedProfile.habits },
                      { label: "HOBBIES E ESTILO DE VIDA", value: selectedProfile.hobbies },
                      { label: "PERSONALIDADE", value: selectedProfile.personality },
                      { label: "RELACIONAMENTO", value: selectedProfile.relationship },
                      { label: "INTERESSES", value: selectedProfile.interests },
                      { label: "IDIOMAS", value: selectedProfile.languages },
                    ].map((section) => {
                      const values = Array.isArray(section.value) ? section.value.filter(Boolean) : [];
                      if (!values.length) return null;

                      return (
                        <div key={section.label} style={{ marginBottom: "18px", background: "#0b0b0b", padding: "14px", border: "1px solid #202020" }}>
                          <span style={{ display: "block", color: "#c9b58a", fontSize: "9px", letterSpacing: "1.5px", marginBottom: "9px" }}>{section.label}</span>
                          <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
                            {values.map((value) => (
                              <span key={value} style={{ border: "1px solid #292929", color: "#e9dfcd", padding: "7px 9px", fontSize: "10px", letterSpacing: "0.4px" }}>
                                {value}
                              </span>
                            ))}
                          </div>
                        </div>
                      );
                    })}

                    {selectedProfile.instagram_username && (
                      <a
                        href={`https://www.instagram.com/${String(selectedProfile.instagram_username).replace(/^@+/, "")}/`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(event) => event.stopPropagation()}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: "100%",
                          minHeight: "48px",
                          marginBottom: "18px",
                          boxSizing: "border-box",
                          border: "1px solid #c9b58a",
                          borderRadius: "10px",
                          background: "rgba(201,181,138,0.05)",
                          color: "#f4ead7",
                          textDecoration: "none",
                          fontSize: "10px",
                          letterSpacing: "2px",
                          fontWeight: 600,
                        }}
                      >
                        INSTAGRAM · @{String(selectedProfile.instagram_username).replace(/^@+/, "")}
                      </a>
                    )}

                    {(() => {
                      const commonConnections = getCommonConnections(selectedProfile);

                      if (!commonConnections.length) return null;

                      return (
                        <div style={{ marginBottom: "18px", background: "#0b0b0b", padding: "16px", border: "1px solid #202020" }}>
                          <div style={{ color: "#f4ead7", fontSize: "12px", letterSpacing: "1.5px", marginBottom: "6px" }}>
                            VOCÊS TÊM {commonConnections.length} {commonConnections.length === 1 ? "CONEXÃO" : "CONEXÕES"}
                          </div>
                          <div style={{ color: "#f4ead7", fontSize: "10px", lineHeight: "1.6", marginBottom: "12px" }}>
                            Alguns interesses e formas de viver que vocês compartilham.
                          </div>
                          <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
                            {commonConnections.map((connection) => (
                              <span key={connection} style={{ border: "1px solid #c9b58a", color: "#c9b58a", padding: "7px 9px", fontSize: "10px", letterSpacing: "0.4px" }}>
                                {connection}
                              </span>
                            ))}
                          </div>
                        </div>
                      );
                    })()}


                  </>
                )}
              </div>
            </div>
          )}


      {privateVaultOpen && screen === "chat" && (
        <div onClick={() => setPrivateVaultOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 2200, background: "rgba(0,0,0,.9)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "14px" }}>
          <section onClick={(event) => event.stopPropagation()} style={{ width: "100%", maxWidth: "560px", maxHeight: "92vh", overflowY: "auto", background: "linear-gradient(160deg,#15120d 0%,#080808 45%,#111 100%)", border: "1px solid #c9b58a", borderRadius: "18px", padding: "20px", color: "#f4ead7", boxShadow: "0 24px 90px rgba(0,0,0,.65)" }}>
            <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
              <div><div style={{ color: "#c9b58a", fontSize: "9px", letterSpacing: "2.5px" }}>ÁREA PRIVADA · MOON</div><h2 style={{ margin: "6px 0 0", fontSize: "23px", fontWeight: 400, letterSpacing: ".3px" }}>Seu espaço reservado</h2><div style={{ color: "#f4ead7", opacity: .82, fontSize: "10px", marginTop: "5px" }}>Até 3 álbuns para compartilhar em qualquer conversa.</div></div>
              <button type="button" aria-label="Fechar MOON Private" onClick={() => setPrivateVaultOpen(false)} style={{ border: "1px solid #c9b58a", borderRadius: "50%", background: "transparent", color: "#c9b58a", width: "38px", height: "38px", cursor: "pointer", fontSize: "20px" }}>×</button>
            </header>
            <div style={{ height: "1px", background: "linear-gradient(90deg,transparent,#c9b58a,transparent)", margin: "15px 0" }} />
            {privateAlbumLoading ? <MoonSkeleton rows={3} compact /> : <div style={{ display: "grid", gap: "10px", margin: "14px 0 18px" }}>
              {privateAlbums.map((album) => {
                const cover = (album.moon_private_album_media || []).find((item) => item.media_type === "image" && item.preview_url) || (album.moon_private_album_media || [])[0];
                return <div key={album.id} style={{ border: "1px solid rgba(201,181,138,.75)", borderRadius: "13px", padding: "10px", display: "flex", alignItems: "center", gap: "12px", background: "rgba(201,181,138,.055)" }}>
                  <button type="button" onClick={() => cover?.preview_url && setPrivateAlbumMediaPreview({ url: cover.preview_url, type: cover.media_type, name: cover.file_name || album.name })} style={{ width: "68px", height: "68px", flex: "0 0 68px", padding: 0, border: "1px solid #c9b58a", borderRadius: "9px", overflow: "hidden", background: "#17130d", cursor: cover?.preview_url ? "zoom-in" : "default" }}>
                    {cover?.preview_url && cover.media_type === "image" ? <img src={cover.preview_url} alt={`Capa de ${album.name}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <span style={{ color: "#c9b58a", fontSize: "24px" }}>{cover?.media_type === "video" ? "▶" : "▧"}</span>}
                  </button>
                  <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontSize: "13px", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{album.name}</div><div style={{ color: "#f4ead7", opacity: .82, fontSize: "10px", marginTop: "5px" }}>{album.moon_private_album_media?.length || 0} mídias no álbum</div><div style={{ color: "#c9b58a", fontSize: "8px", letterSpacing: "1px", marginTop: "7px" }}>ÁLBUM PARTICULAR</div></div>
                  <div style={{ display: "grid", gap: "6px" }}><button type="button" disabled={privateAlbumSaving} onClick={() => startEditingPrivateAlbum(album)} style={{ border: "1px solid #c9b58a", borderRadius: "7px", background: "transparent", color: "#c9b58a", padding: "8px 10px", fontSize: "8px", letterSpacing: ".8px", cursor: "pointer" }}>EDITAR</button><button type="button" disabled={privateAlbumSaving || !(album.moon_private_album_media || []).length} onClick={() => sendPrivateAlbum(album)} style={{ border: "1px solid #c9b58a", borderRadius: "7px", background: "#c9b58a", color: "#090909", padding: "8px 10px", fontSize: "8px", fontWeight: 700, letterSpacing: ".8px", cursor: "pointer", opacity: !(album.moon_private_album_media || []).length ? .45 : 1 }}>ENVIAR</button></div>
                </div>;
              })}
              {!privateAlbums.length && <div style={{ textAlign: "center", padding: "20px 12px", border: "1px dashed rgba(201,181,138,.6)", borderRadius: "12px", color: "#f4ead7", fontSize: "11px", lineHeight: 1.6 }}>Sua galeria privada começa aqui.<br />Crie seu primeiro álbum abaixo.</div>}
            </div>}
            {((!privateAlbumEditing && privateAlbums.length < 3) || privateAlbumEditing) && <div style={{ borderTop: "1px solid rgba(201,181,138,.45)", paddingTop: "17px", marginTop: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", marginBottom: "12px" }}><div><div style={{ color: "#c9b58a", fontSize: "9px", letterSpacing: "1.8px" }}>{privateAlbumEditing ? "PERSONALIZAR ÁLBUM" : "NOVO ÁLBUM PRIVATE"}</div><div style={{ fontSize: "15px", marginTop: "5px" }}>{privateAlbumEditing ? "Editar seu álbum" : "Crie uma coleção"}</div></div><span style={{ color: "#c9b58a", fontSize: "9px", border: "1px solid rgba(201,181,138,.55)", borderRadius: "20px", padding: "6px 9px" }}>{privateAlbumEditing ? "EDIÇÃO" : `${privateAlbums.length}/3 ÁLBUNS`}</span></div>
              <input value={privateAlbumName} onChange={(event) => setPrivateAlbumName(event.target.value)} maxLength={40} placeholder="Dê um nome ao álbum" style={{ width: "100%", boxSizing: "border-box", height: "46px", padding: "0 13px", border: "1px solid #c9b58a", borderRadius: "9px", background: "#0d0c0a", color: "#f4ead7", marginBottom: "13px", outline: "none", fontSize: "12px" }} />
              {privateAlbumEditing?.moon_private_album_media?.length > 0 && <><div style={{ color: "#c9b58a", fontSize: "9px", letterSpacing: "1.3px", margin: "10px 0" }}>MÍDIAS DO ÁLBUM · TOQUE PARA AMPLIAR</div><div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "8px", marginBottom: "15px" }}>{privateAlbumEditing.moon_private_album_media.filter((item) => !privateAlbumRemovedMedia.includes(item.id)).map((item) => <div key={item.id} style={{ position: "relative", border: "1px solid rgba(201,181,138,.8)", borderRadius: "9px", overflow: "hidden", background: "#111" }}><button type="button" onClick={() => item.preview_url && setPrivateAlbumMediaPreview({ url: item.preview_url, type: item.media_type, name: item.file_name || "Mídia do álbum" })} style={{ display: "block", width: "100%", height: "94px", border: 0, padding: 0, background: "#17130d", cursor: item.preview_url ? "zoom-in" : "default" }}>{item.media_type === "image" && item.preview_url ? <img src={item.preview_url} alt={item.file_name || "Foto do álbum"} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <span style={{ color: "#c9b58a", fontSize: "24px" }}>{item.media_type === "video" ? "▶" : "▧"}</span>}</button><button type="button" aria-label="Remover mídia" onClick={() => setPrivateAlbumRemovedMedia((current) => current.includes(item.id) ? current : [...current, item.id])} style={{ position: "absolute", top: "5px", right: "5px", width: "25px", height: "25px", border: "1px solid #c9b58a", borderRadius: "50%", background: "rgba(0,0,0,.88)", color: "#f4ead7", fontSize: "16px", cursor: "pointer" }}>×</button></div>)}</div>{privateAlbumRemovedMedia.length > 0 && <div style={{ color: "#c9b58a", fontSize: "10px", margin: "-5px 0 12px" }}>{privateAlbumRemovedMedia.length} mídia(s) marcada(s) para remoção ao salvar.</div>}</>}
              <div style={{ border: "1px dashed #c9b58a", borderRadius: "12px", padding: "15px", background: "linear-gradient(135deg,rgba(201,181,138,.12),rgba(201,181,138,.025))", textAlign: "center", marginBottom: "12px" }}>
                <div style={{ width: "42px", height: "42px", border: "1px solid #c9b58a", borderRadius: "50%", display: "grid", placeItems: "center", margin: "0 auto 9px", color: "#c9b58a", fontSize: "25px" }}>＋</div>
                <div style={{ color: "#f4ead7", fontSize: "12px", fontWeight: 600 }}>{privateAlbumEditing ? "Adicionar mais fotos ou vídeos" : "Adicione fotos e vídeos"}</div><div style={{ color: "#f4ead7", opacity: .8, fontSize: "9px", marginTop: "5px", marginBottom: "12px" }}>Selecione várias mídias. Toque em uma miniatura para ampliar antes de salvar.</div>
                <label style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px", minHeight: "40px", padding: "0 18px", borderRadius: "8px", background: "#c9b58a", color: "#090909", fontSize: "9px", fontWeight: 700, letterSpacing: "1px", cursor: "pointer" }}>＋ ADICIONAR MÍDIAS<input type="file" accept="image/*,video/*" multiple onChange={(event) => { const selected = Array.from(event.target.files || []); setPrivateAlbumFiles((current) => [...current, ...selected]); event.target.value = ""; }} style={{ display: "none" }} /></label>
              </div>
              {privateAlbumFiles.length > 0 && <><div style={{ color: "#c9b58a", fontSize: "9px", letterSpacing: "1.3px", marginBottom: "9px" }}>NOVAS MÍDIAS · {privateAlbumFiles.length} SELECIONADAS</div><div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "8px", marginBottom: "15px" }}>{privateAlbumFiles.map((file, index) => { const localUrl = URL.createObjectURL(file); return <div key={`${file.name}-${file.lastModified}-${index}`} style={{ position: "relative", border: "1px solid #c9b58a", borderRadius: "9px", overflow: "hidden", background: "#111" }}><button type="button" onClick={() => setPrivateAlbumMediaPreview({ url: localUrl, type: file.type.startsWith("video/") ? "video" : "image", name: file.name })} style={{ display: "block", width: "100%", height: "94px", border: 0, padding: 0, background: "#17130d", cursor: "zoom-in" }}>{file.type.startsWith("image/") ? <img src={localUrl} alt={file.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <span style={{ color: "#c9b58a", fontSize: "24px" }}>▶</span>}</button><button type="button" aria-label="Remover mídia selecionada" onClick={() => setPrivateAlbumFiles((current) => current.filter((_, i) => i !== index))} style={{ position: "absolute", top: "5px", right: "5px", width: "25px", height: "25px", border: "1px solid #c9b58a", borderRadius: "50%", background: "rgba(0,0,0,.88)", color: "#f4ead7", fontSize: "16px", cursor: "pointer" }}>×</button></div>; })}</div></>}
              <div style={{ display: "flex", gap: "9px", marginTop: "15px" }}><button type="button" disabled={privateAlbumSaving} onClick={cancelEditingPrivateAlbum} style={{ flex: 1, minHeight: "44px", border: "1px solid #c9b58a", borderRadius: "8px", background: "transparent", color: "#c9b58a", fontSize: "9px", letterSpacing: "1px", cursor: "pointer" }}>CANCELAR</button><button type="button" disabled={privateAlbumSaving} onClick={savePrivateAlbum} style={{ flex: 2, minHeight: "44px", border: "1px solid #c9b58a", borderRadius: "8px", background: "#c9b58a", color: "#090909", fontSize: "9px", fontWeight: 700, letterSpacing: "1px", cursor: "pointer", opacity: privateAlbumSaving ? .6 : 1 }}>{privateAlbumSaving ? "SALVANDO..." : privateAlbumEditing ? "SALVAR ALTERAÇÕES" : "CRIAR ÁLBUM PRIVATE"}</button></div>
            </div>}
            {privateAlbums.length >= 3 && !privateAlbumEditing && <div style={{ color: "#c9b58a", fontSize: "9px", textAlign: "center", marginTop: "13px", letterSpacing: "1px" }}>LIMITE DE 3 ÁLBUNS ATINGIDO</div>}
          </section>
        </div>
      )}

      {privateAlbumViewer && (
        <div onClick={() => { setPrivateAlbumViewer(null); setPrivateAlbumViewerUrls([]); }} style={{ position: "fixed", inset: 0, zIndex: 2300, background: "rgba(0,0,0,.97)", display: "flex", alignItems: "center", justifyContent: "center", padding: "14px" }}>
          <section onClick={(event) => event.stopPropagation()} style={{ width: "100%", maxWidth: "680px", maxHeight: "92vh", overflowY: "auto", background: "#090909", border: "1px solid #c9b58a", borderRadius: "15px", padding: "17px", color: "#f4ead7" }}><header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}><div><div style={{ color: "#c9b58a", fontSize: "8px", letterSpacing: "1.8px" }}>GALERIA PRIVADA</div><h2 style={{ margin: "5px 0 0", fontSize: "19px", fontWeight: 400 }}>{privateAlbumViewer.name}</h2></div><button type="button" onClick={() => { setPrivateAlbumViewer(null); setPrivateAlbumViewerUrls([]); }} style={{ border: "1px solid #c9b58a", borderRadius: "50%", background: "transparent", color: "#c9b58a", width: "35px", height: "35px", cursor: "pointer", fontSize: "18px" }}>×</button></header>{privateAlbumViewerLoading ? <MoonSkeleton rows={3} /> : <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "9px" }}>{privateAlbumViewerUrls.map((media) => <button type="button" key={media.id} onClick={() => setPrivateAlbumMediaPreview({ url: media.url, type: media.media_type, name: "Mídia do álbum" })} style={{ display: "block", width: "100%", height: "auto", minHeight: "130px", maxHeight: "300px", padding: 0, border: "1px solid #c9b58a", borderRadius: "8px", overflow: "hidden", background: "#111", cursor: "zoom-in" }}>{media.media_type === "video" ? <div style={{ position: "relative" }}><video src={media.url} muted playsInline preload="metadata" style={{ width: "100%", height: "190px", objectFit: "cover", display: "block" }} /><span style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", color: "white", fontSize: "28px", textShadow: "0 2px 8px #000" }}>▶</span></div> : <img src={media.url} alt="Mídia do álbum" style={{ width: "100%", height: "190px", objectFit: "cover", display: "block" }} />}</button>)}</div>}</section>
        </div>
      )}

      {privateAlbumMediaPreview && (
        <div onClick={() => setPrivateAlbumMediaPreview(null)} style={{ position: "fixed", inset: 0, zIndex: 2400, background: "rgba(0,0,0,.97)", display: "flex", alignItems: "center", justifyContent: "center", padding: "18px" }}>
          <button type="button" aria-label="Fechar prévia" onClick={() => setPrivateAlbumMediaPreview(null)} style={{ position: "absolute", top: "18px", right: "18px", width: "40px", height: "40px", border: "1px solid #c9b58a", borderRadius: "50%", background: "#090909", color: "#c9b58a", fontSize: "22px", cursor: "pointer" }}>×</button>
          <div onClick={(event) => event.stopPropagation()} style={{ maxWidth: "min(92vw,900px)", maxHeight: "86vh", display: "grid", placeItems: "center" }}>
            {privateAlbumMediaPreview.type === "video" ? <video src={privateAlbumMediaPreview.url} controls autoPlay playsInline style={{ maxWidth: "92vw", maxHeight: "82vh", border: "1px solid #c9b58a", borderRadius: "8px" }} /> : <img src={privateAlbumMediaPreview.url} alt={privateAlbumMediaPreview.name || "Prévia da mídia"} style={{ maxWidth: "92vw", maxHeight: "82vh", objectFit: "contain", border: "1px solid #c9b58a", borderRadius: "8px" }} />}
            <div style={{ color: "#c9b58a", fontSize: "10px", marginTop: "10px", letterSpacing: "1px" }}>{privateAlbumMediaPreview.name || "PRÉVIA DA MÍDIA"}</div>
          </div>
        </div>
      )}

      {followListOpen && (
        <div onClick={() => setFollowListOpen(null)} style={{ position: "fixed", inset: 0, zIndex: 1500, background: "rgba(0,0,0,.82)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "18px" }}>
          <section onClick={(event) => event.stopPropagation()} style={{ width: "100%", maxWidth: "440px", maxHeight: "82vh", overflowY: "auto", background: "#090909", border: "1px solid rgba(201,181,138,.35)", borderRadius: "16px", padding: "18px", color: "#f4ead7" }}>
            <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", marginBottom: "16px" }}>
              <div>
                <div style={{ color: "#c9b58a", fontSize: "9px", letterSpacing: "2px", marginBottom: "6px" }}>CONEXÕES MOON</div>
                <h2 style={{ margin: 0, fontSize: "17px", fontWeight: 400 }}>{followListOpen.listType === "followers" ? "Seguidores" : "Seguindo"}</h2>
                <div style={{ color: "#f4ead7", fontSize: "10px", marginTop: "5px" }}>{followListOpen.profile.name || "Perfil"}</div>
              </div>
              <button type="button" onClick={() => setFollowListOpen(null)} aria-label="Fechar lista" style={{ width: "34px", height: "34px", border: "1px solid #292929", background: "transparent", color: "#c9b58a", cursor: "pointer", fontSize: "18px" }}>×</button>
            </header>
            {followListLoading ? <MoonSkeleton rows={4} compact /> : followListError ? (
              <p style={{ color: "#d6a6a0", fontSize: "12px", lineHeight: 1.6 }}>{followListError}</p>
            ) : followListUsers.length === 0 ? (
              <div style={{ padding: "28px 12px", textAlign: "center", border: "1px solid #1d1b18", borderRadius: "10px" }}>
                <div style={{ color: "#c9b58a", fontSize: "24px", marginBottom: "8px" }}>☾</div>
                <div style={{ color: "#e9dfcd", fontSize: "12px" }}>Ainda não há ninguém nesta lista.</div>
                <div style={{ color: "#f4ead7", fontSize: "10px", marginTop: "6px" }}>As conexões aparecerão aqui conforme forem acontecendo.</div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {followListUsers.map((person) => (
                  <button key={person.id} type="button" onClick={async () => { setFollowListOpen(null); await openProfileDetails(person); }} style={{ display: "flex", alignItems: "center", gap: "12px", width: "100%", padding: "12px", textAlign: "left", border: "1px solid #24211c", borderRadius: "10px", background: "#0d0c0a", color: "#f4ead7", cursor: "pointer" }}>
                    <div style={{ width: "38px", height: "38px", flexShrink: 0, borderRadius: "50%", border: "1px solid rgba(201,181,138,.4)", display: "grid", placeItems: "center", color: "#c9b58a", fontSize: "14px", background: "#15120d" }}>{(person.name || "M").trim().charAt(0).toUpperCase()}</div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontSize: "12px", marginBottom: "4px" }}>{person.name || "Pessoa da MOON"}</div>
                      <div style={{ color: "#817a6e", fontSize: "10px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{person.city || person.bio || "Ver perfil"}</div>
                    </div>
                    <span style={{ color: "#c9b58a", fontSize: "16px" }}>›</span>
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {screen === "filters" && (
        <section
          className="moon-filters-screen"
          style={{
            width: "100%",
            maxWidth: "620px",
            minHeight: "100vh",
            padding: "35px 20px",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
              marginBottom: "35px",
            }}
          >
            <button
              type="button"
              onClick={() => {
                setMessage("");
                setScreen("inside");
              }}
              title="Voltar para Discovery"
              style={{
                width: "42px",
                height: "36px",
                border: "1px solid #292929",
                background: "#0b0b0b",
                color: "#c9b58a",
                fontSize: "16px",
                cursor: "pointer",
              }}
            >
              ←
            </button>

            <div
              style={{
                color: "#f4ead7",
                fontSize: "15px",
                letterSpacing: "4px",
                textAlign: "center",
                flex: 1,
              }}
            >
              FILTROS
            </div>

            <button
              type="button"
              onClick={cancelFilters}
              title="Cancelar e limpar filtros"
              style={{
                width: "42px",
                height: "36px",
                border: "1px solid #292929",
                background: "#0b0b0b",
                color: "#c9b58a",
                fontSize: "17px",
                cursor: "pointer",
              }}
            >
              ×
            </button>
          </div>

          <style>{`
            .moon-filters-screen button,
            .moon-filters-screen select {
              border-radius: 10px;
            }
            .moon-filters-screen .moon-filters-card {
              border-radius: 10px;
            }
          `}</style>

          <div
            className="moon-filters-card"
            style={{
              border: "1px solid #292929",
              background: "#0b0b0b",
              padding: "20px",
            }}
          >
            <p
              style={{
                color: "#f4ead7",
                fontSize: "9px",
                letterSpacing: "1.6px",
                margin: "0 0 22px",
                textAlign: "center",
              }}
            >
              DEFINA COMO VOCÊ QUER ENCONTRAR PESSOAS
            </p>

            <div style={{ marginBottom: "24px" }}>
              <p style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "2px", margin: "0 0 10px" }}>
                IDADE
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                <label style={{ color: "#f4ead7", fontSize: "8px", letterSpacing: "1.2px" }}>
                  MÍNIMO
                  <select
                    value={filterDraftMinAge}
                    onChange={(event) => {
                      const value = Number(event.target.value);
                      setFilterDraftMinAge(value);
                      if (value > filterDraftMaxAge) setFilterDraftMaxAge(value);
                    }}
                    style={{
                      width: "100%",
                      marginTop: "6px",
                      background: "#101010",
                      color: "#e9dfcd",
                      border: "1px solid #292929",
                      padding: "11px",
                      outline: "none",
                    }}
                  >
                    {Array.from({ length: 48 }, (_, i) => i + 18).map((age) => (
                      <option key={age} value={age}>{age} anos</option>
                    ))}
                  </select>
                </label>

                <label style={{ color: "#f4ead7", fontSize: "8px", letterSpacing: "1.2px" }}>
                  MÁXIMO
                  <select
                    value={filterDraftMaxAge}
                    onChange={(event) => {
                      const value = Number(event.target.value);
                      setFilterDraftMaxAge(value);
                      if (value < filterDraftMinAge) setFilterDraftMinAge(value);
                    }}
                    style={{
                      width: "100%",
                      marginTop: "6px",
                      background: "#101010",
                      color: "#e9dfcd",
                      border: "1px solid #292929",
                      padding: "11px",
                      outline: "none",
                    }}
                  >
                    {Array.from({ length: 48 }, (_, i) => i + 18).map((age) => (
                      <option key={age} value={age}>{age === 65 ? "65+" : `${age} anos`}</option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            <div style={{ marginBottom: "24px" }}>
              <p style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "2px", margin: "0 0 10px" }}>
                IDENTIDADE
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
                {["Homem cis", "Não binário", "Homem trans", "Mulher trans", "Outra"].map((option) => {
                  const selected = filterDraftIdentity.includes(option);

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setFilterDraftIdentity((current) =>
                          current.includes(option)
                            ? current.filter((item) => item !== option)
                            : [...current, option]
                        )
                      }
                      style={{
                        minHeight: "44px",
                        border: selected ? "1px solid #c9b58a" : "1px solid #292929",
                        background: selected ? "#15130f" : "#0b0b0b",
                        color: selected ? "#f4ead7" : "#c9b58a",
                        fontSize: "9px",
                        letterSpacing: "0.7px",
                        cursor: "pointer",
                      }}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ marginBottom: "24px" }}>
              <p style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "2px", margin: "0 0 10px" }}>
                SEXUALIDADE
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px" }}>
                {["Gay", "Bissexual", "Pansexual", "Outra"].map((option) => {
                  const selected = filterDraftSexuality.includes(option);

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setFilterDraftSexuality((current) =>
                          current.includes(option)
                            ? current.filter((item) => item !== option)
                            : [...current, option]
                        )
                      }
                      style={{
                        height: "44px",
                        border: selected ? "1px solid #c9b58a" : "1px solid #292929",
                        background: selected ? "#15130f" : "#0b0b0b",
                        color: selected ? "#f4ead7" : "#c9b58a",
                        fontSize: "10px",
                        letterSpacing: "1px",
                        cursor: "pointer",
                      }}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ marginBottom: "24px" }}>
              <p style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "2px", margin: "0 0 10px" }}>
                INTENÇÃO
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px" }}>
                {["Relacionamento", "Conhecer", "Casual", "Amizade", "Conversar", "Ainda não sei"].map((option) => {
                  const selected = filterDraftIntention.includes(option);

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setFilterDraftIntention((current) =>
                          current.includes(option)
                            ? current.filter((item) => item !== option)
                            : [...current, option]
                        )
                      }
                      style={{
                        minHeight: "44px",
                        border: selected ? "1px solid #c9b58a" : "1px solid #292929",
                        background: selected ? "#15130f" : "#0b0b0b",
                        color: selected ? "#f4ead7" : "#c9b58a",
                        fontSize: "10px",
                        letterSpacing: "1px",
                        cursor: "pointer",
                      }}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ marginBottom: "24px" }}>
              <p style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "2px", margin: "0 0 10px" }}>
                VÍCIOS / HÁBITOS
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px" }}>
                {["Fuma", "Não fuma", "Bebe", "Não bebe"].map((option) => {
                  const selected = filterDraftHabits.includes(option);

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setFilterDraftHabits((current) =>
                          current.includes(option)
                            ? current.filter((item) => item !== option)
                            : [...current, option]
                        )
                      }
                      style={{
                        minHeight: "44px",
                        border: selected ? "1px solid #c9b58a" : "1px solid #292929",
                        background: selected ? "#15130f" : "#0b0b0b",
                        color: selected ? "#f4ead7" : "#c9b58a",
                        fontSize: "10px",
                        letterSpacing: "1px",
                        cursor: "pointer",
                      }}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ marginBottom: "24px" }}>
              <p style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "2px", margin: "0 0 10px" }}>
                HOBBIES E ESTILO DE VIDA
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
                {["Academia", "Esportes", "Praia", "Natureza", "Viagens", "Games", "Filmes e séries", "Música", "Culinária", "Gastronomia", "Leitura", "Arte", "Fotografia", "Festas", "Animais", "Carros", "Tecnologia", "Cultura"].map((option) => {
                  const selected = filterDraftHobbies.includes(option);

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setFilterDraftHobbies((current) =>
                          current.includes(option)
                            ? current.filter((item) => item !== option)
                            : [...current, option]
                        )
                      }
                      style={{
                        minHeight: "44px",
                        border: selected ? "1px solid #c9b58a" : "1px solid #292929",
                        background: selected ? "#15130f" : "#0b0b0b",
                        color: selected ? "#f4ead7" : "#c9b58a",
                        fontSize: "10px",
                        letterSpacing: "1px",
                        cursor: "pointer",
                      }}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ marginBottom: "24px" }}>
              <p style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "2px", margin: "0 0 10px" }}>
                PERSONALIDADE
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
                {["Extrovertido", "Introvertido", "Comunicativo", "Reservado", "Romântico", "Carinhoso", "Aventureiro", "Tranquilo", "Divertido", "Sério", "Espontâneo", "Caseiro", "Sociável"].map((option) => {
                  const selected = filterDraftPersonality.includes(option);

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setFilterDraftPersonality((current) =>
                          current.includes(option)
                            ? current.filter((item) => item !== option)
                            : [...current, option]
                        )
                      }
                      style={{
                        minHeight: "44px",
                        border: selected ? "1px solid #c9b58a" : "1px solid #292929",
                        background: selected ? "#15130f" : "#0b0b0b",
                        color: selected ? "#f4ead7" : "#c9b58a",
                        fontSize: "10px",
                        letterSpacing: "1px",
                        cursor: "pointer",
                      }}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ marginBottom: "24px" }}>
              <p style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "2px", margin: "0 0 10px" }}>
                RELACIONAMENTO
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px" }}>
                {["Solteiro", "Relacionamento aberto", "Monogâmico", "Não monogâmico"].map((option) => {
                  const selected = filterDraftRelationship.includes(option);

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setFilterDraftRelationship((current) =>
                          current.includes(option)
                            ? current.filter((item) => item !== option)
                            : [...current, option]
                        )
                      }
                      style={{
                        minHeight: "44px",
                        border: selected ? "1px solid #c9b58a" : "1px solid #292929",
                        background: selected ? "#15130f" : "#0b0b0b",
                        color: selected ? "#f4ead7" : "#c9b58a",
                        fontSize: "10px",
                        letterSpacing: "1px",
                        cursor: "pointer",
                      }}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ marginBottom: "24px" }}>
              <p style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "2px", margin: "0 0 10px" }}>
                INTERESSES
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
                {["Gastronomia", "Moda", "Negócios", "Finanças", "Cinema", "Política", "Espiritualidade"].map((option) => {
                  const selected = filterDraftInterests.includes(option);

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setFilterDraftInterests((current) =>
                          current.includes(option)
                            ? current.filter((item) => item !== option)
                            : [...current, option]
                        )
                      }
                      style={{
                        minHeight: "44px",
                        border: selected ? "1px solid #c9b58a" : "1px solid #292929",
                        background: selected ? "#15130f" : "#0b0b0b",
                        color: selected ? "#f4ead7" : "#c9b58a",
                        fontSize: "10px",
                        letterSpacing: "1px",
                        cursor: "pointer",
                      }}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ marginBottom: "24px" }}>
              <p style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "2px", margin: "0 0 10px" }}>
                IDIOMAS
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
                {["Português", "Inglês", "Espanhol", "Francês", "Italiano", "Alemão", "Libras", "Outro"].map((option) => {
                  const selected = filterDraftLanguages.includes(option);

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setFilterDraftLanguages((current) =>
                          current.includes(option)
                            ? current.filter((item) => item !== option)
                            : [...current, option]
                        )
                      }
                      style={{
                        minHeight: "44px",
                        border: selected ? "1px solid #c9b58a" : "1px solid #292929",
                        background: selected ? "#15130f" : "#0b0b0b",
                        color: selected ? "#f4ead7" : "#c9b58a",
                        fontSize: "10px",
                        letterSpacing: "1px",
                        cursor: "pointer",
                      }}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ marginBottom: "24px" }}>
              <p style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "2px", margin: "0 0 10px" }}>
                POSIÇÃO
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
                {["Ativo", "Passivo", "Versátil"].map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFilterDraftPosition(filterDraftPosition === option ? "" : option)}
                    style={{
                      height: "44px",
                      border: filterDraftPosition === option ? "1px solid #c9b58a" : "1px solid #292929",
                      background: filterDraftPosition === option ? "#15130f" : "#0b0b0b",
                      color: filterDraftPosition === option ? "#f4ead7" : "#c9b58a",
                      fontSize: "10px",
                      letterSpacing: "1px",
                      cursor: "pointer",
                    }}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: "28px" }}>
              <p style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "2px", margin: "0 0 10px" }}>
                DISPONIBILIDADE
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px" }}>
                {["Agora", "Mais tarde", "Outro dia", "Conversar"].map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() =>
                      setFilterDraftAvailability(
                        filterDraftAvailability === option ? "" : option
                      )
                    }
                    style={{
                      height: "48px",
                      border:
                        filterDraftAvailability === option
                          ? "1px solid #c9b58a"
                          : "1px solid #292929",
                      background:
                        filterDraftAvailability === option
                          ? "#15130f"
                          : "#0b0b0b",
                      color:
                        filterDraftAvailability === option
                          ? "#f4ead7"
                          : "#c9b58a",
                      fontSize: "10px",
                      letterSpacing: "1px",
                      cursor: "pointer",
                    }}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={applyFilters}
              style={{
                width: "100%",
                height: "48px",
                border: "1px solid #c9b58a",
                background: "#c9b58a",
                color: "#050505",
                fontSize: "10px",
                letterSpacing: "2.2px",
                cursor: "pointer",
              }}
            >
              APLICAR FILTROS
            </button>
          </div>
        </section>
      )}

      {screen === "notifications" && (
        <section style={{ width: "100%", maxWidth: "760px", minHeight: "100vh", padding: "28px 18px 110px", boxSizing: "border-box", margin: "0 auto", color: "#f4ead7" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", marginBottom: "28px" }}>
            <button type="button" onClick={() => { setScreen("inside"); setMessage(""); }} style={{ border: 0, background: "transparent", color: "#c9b58a", padding: "8px 0", cursor: "pointer", fontSize: "11px", letterSpacing: "1px" }}>← VOLTAR</button>
            <div style={{ textAlign: "center", flex: 1 }}><div className="moon-logo">MOON</div><div style={{ color: "#f4ead7", fontSize: "9px", letterSpacing: "2px", marginTop: "5px" }}>CENTRAL DE NOTIFICAÇÕES</div></div>
            <button type="button" onClick={markAllNotificationsAsRead} disabled={!notifications.some((item) => !item.is_read)} style={{ border: "1px solid rgba(201,181,138,.3)", borderRadius: "10px", background: "rgba(201,181,138,.05)", color: notifications.some((item) => !item.is_read) ? "#c9b58a" : "#625d53", padding: "9px 10px", fontSize: "8px", letterSpacing: ".5px", cursor: notifications.some((item) => !item.is_read) ? "pointer" : "default", whiteSpace: "nowrap" }}>LER TUDO</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5,minmax(0,1fr))", gap: "6px", padding: "5px", border: "1px solid #24211b", borderRadius: "13px", background: "#090909", marginBottom: "18px" }}>
            {[ ["all","Todas"], ["unread","Não lidas"], ["social","Interações"], ["message","Mensagens"], ["match","Conexões"] ].map(([value,label]) => <button key={value} type="button" onClick={() => setNotificationFilter(value)} style={{ minHeight: "37px", border: notificationFilter === value ? "1px solid rgba(201,181,138,.5)" : "1px solid transparent", borderRadius: "9px", background: notificationFilter === value ? "rgba(201,181,138,.12)" : "transparent", color: notificationFilter === value ? "#e8d4a4" : "#817b71", fontSize: "9px", cursor: "pointer", padding: "4px 2px" }}>{label}</button>)}
          </div>
          {message && <p style={{ color: "#c9b58a", fontSize: "11px", lineHeight: 1.6 }}>{message}</p>}
          {(() => {
            const filtered = notifications.filter((item) => {
              if (notificationFilter === "unread") return !item.is_read;
              if (notificationFilter === "social") return ["like", "follow", "comment", "story_interaction", "screenshot"].includes(item.type);
              if (notificationFilter === "message") return item.type === "message";
              if (notificationFilter === "match") return item.type === "match";
              return true;
            });
            const details = (item) => {
              const customTitle = typeof item.title === "string" && item.title.trim() ? item.title : "";
              const customBody = typeof item.body === "string" && item.body.trim() ? item.body : "";
              const defaults = {
                like: ["Alguém demonstrou interesse", "Uma pessoa curtiu seu perfil."],
                message: ["Nova mensagem", "Você recebeu uma mensagem na MOON."],
                match: ["Nova conexão 🌙", "Uma conexão aconteceu entre vocês."],
                boost: ["Você recebeu um Boost", "Um benefício foi disponibilizado para seu perfil."],
                screenshot: ["Aviso de captura de tela", "Houve uma captura de tela relacionada à sua atividade."],
                profile_view_access: ["Viu Você liberado", "O recurso Viu Você está disponível."],
                follow: ["Novo seguidor", "Alguém começou a seguir seu perfil."],
                story_interaction: ["Interação em Conexões MOON", "Alguém interagiu com uma experiência sua."],
                comment: ["Novo comentário", "Alguém comentou na sua publicação."],
              };
              const fallback = defaults[item.type] || ["Novidade na MOON", "Há uma atualização na sua conta."];
              return { title: customTitle || fallback[0], body: customBody || fallback[1] };
            };
            if (!filtered.length) return <div style={{ textAlign: "center", padding: "62px 20px", border: "1px solid #211f1a", borderRadius: "18px", background: "linear-gradient(160deg,#0c0b09,#080808)" }}><div style={{ fontSize: "30px", color: "#c9b58a", marginBottom: "14px" }}>☾</div><div style={{ color: "#f4ead7", fontSize: "13px", letterSpacing: "1.3px", marginBottom: "8px" }}>{notificationFilter === "unread" ? "TUDO EM DIA" : "AINDA NÃO HÁ NOTIFICAÇÕES"}</div><div style={{ color: "#f4ead7", fontSize: "11px", lineHeight: 1.7 }}>Quando algo acontecer na sua MOON, você verá aqui.</div></div>;
            return <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>{filtered.map((item) => {
              const detail = details(item);
              const icons = { like: "♡", message: "✉", match: "☾", boost: "✦", screenshot: "▣", profile_view_access: "◉", follow: "+", story_interaction: "✧", comment: "💬" };
              const time = item.created_at ? new Date(item.created_at).toLocaleString("pt-BR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }) : "";
              return <button key={item.id} type="button" onClick={() => activateNotification(item)} style={{ width: "100%", display: "flex", alignItems: "flex-start", gap: "12px", textAlign: "left", padding: "15px 13px", border: item.is_read ? "1px solid #211f1a" : "1px solid rgba(201,181,138,.32)", borderRadius: "14px", background: item.is_read ? "rgba(255,255,255,.012)" : "linear-gradient(110deg,rgba(201,181,138,.09),rgba(201,181,138,.025))", color: "#f4ead7", cursor: "pointer" }}>
                <span style={{ width: "42px", height: "42px", flex: "0 0 42px", borderRadius: "50%", display: "grid", placeItems: "center", background: "rgba(201,181,138,.09)", color: "#d6bd80", fontSize: "21px", boxShadow: item.is_read ? "none" : "0 0 18px rgba(201,181,138,.07)" }}>{icons[item.type] || "☾"}</span>
                <span style={{ flex: 1, minWidth: 0 }}><span style={{ display: "flex", alignItems: "center", gap: "7px", flexWrap: "wrap" }}><strong style={{ fontSize: "12px", fontWeight: 600 }}>{detail.title}</strong>{!item.is_read && <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#d6bd80", boxShadow: "0 0 8px rgba(214,189,128,.5)" }} />}</span><span style={{ display: "block", marginTop: "5px", color: "#f4ead7", fontSize: "11px", lineHeight: 1.6 }}>{detail.body}</span><span style={{ display: "block", marginTop: "8px", color: "#f4ead7", fontSize: "9px", letterSpacing: ".3px" }}>{time}</span></span><span style={{ color: "#82765a", fontSize: "16px", paddingTop: "3px" }}>›</span>
              </button>;
            })}</div>;
          })()}
        </section>
      )}

      {screen === "groups" && <MoonGroups currentUserId={currentUserId} onBack={() => { setScreen("events"); setEventsTab("eventos"); window.scrollTo({ top: 0, behavior: "smooth" }); }} />}

      {screen === "inside" && (
        <section
          style={{
            width:
              "100%",
            maxWidth:
              "1000px",
            minHeight:
              "100vh",
            padding:
              "18px 20px 110px",
          }}
        >

          {/* HEADER */}

          <div
            style={{
              textAlign:
                "center",
              marginBottom:
                "16px",
            }}
          >

            <div className="moon-logo">
              MOON
            </div>

            <p className="moon-tagline">
              FIND YOUR NIGHT.
            </p>


          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "9px", maxWidth: "760px", margin: "-18px auto 18px" }}>
            <button type="button" onClick={openFiltersPage} aria-label="Abrir filtros de descoberta" title="Filtros" style={{ position: "relative", width: "42px", height: "42px", border: "1px solid rgba(201,181,138,.62)", borderRadius: "50%", background: (identityFilter?.length || sexualityFilter?.length || positionFilter?.length || availabilityFilter?.length || minAge !== 18 || maxAge !== 65) ? "rgba(201,181,138,.16)" : "rgba(201,181,138,.045)", color: "#fff", cursor: "pointer", display: "grid", placeItems: "center" }}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/><circle cx="8" cy="6" r="1.7" fill="#080808" stroke="currentColor" strokeWidth="1.5"/><circle cx="15" cy="12" r="1.7" fill="#080808" stroke="currentColor" strokeWidth="1.5"/><circle cx="12" cy="18" r="1.7" fill="#080808" stroke="currentColor" strokeWidth="1.5"/></svg>
              {(identityFilter?.length || sexualityFilter?.length || positionFilter?.length || availabilityFilter?.length || minAge !== 18 || maxAge !== 65) ? <span style={{ position: "absolute", top: "1px", right: "1px", width: "7px", height: "7px", borderRadius: "50%", background: "#d6bd80", border: "1px solid #080808" }} /> : null}
            </button>
            <button type="button" onClick={openNotificationCenter} aria-label="Abrir central de notificações" title="Notificações" style={{ position: "relative", width: "42px", height: "42px", border: "1px solid rgba(201,181,138,.62)", borderRadius: "50%", background: "rgba(201,181,138,.045)", color: "#fff", cursor: "pointer", display: "grid", placeItems: "center" }}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M10 21h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              {notifications.some((item) => !item.is_read) && <span style={{ position: "absolute", top: "-2px", right: "-2px", minWidth: "16px", height: "16px", padding: "0 4px", boxSizing: "border-box", borderRadius: "999px", background: "#d6bd80", color: "#080808", fontSize: "8px", fontWeight: 800, display: "grid", placeItems: "center", border: "2px solid #080808" }}>{notifications.filter((item) => !item.is_read).length > 99 ? "99+" : notifications.filter((item) => !item.is_read).length}</span>}
            </button>
          </div>

          {/* ABAS PRINCIPAIS DO DISCOVERY */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", width: "min(390px, calc(100% - 24px))", maxWidth: "390px", margin: "0 auto 14px", padding: "3px", border: "1px solid rgba(201,181,138,.55)", borderRadius: "999px", background: "rgba(201,181,138,.035)", boxShadow: "0 0 18px rgba(201,181,138,.06)" }}>
            {[{ id: "perto", label: "Descobrir", icon: <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.7"/><path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg> }, { id: "feed", label: "Feed", icon: <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke="currentColor" strokeWidth="1.6"/><path d="M7.5 8h9M7.5 12h9M7.5 16h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg> }, { id: "mapa", label: "Mapa", icon: <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2V6Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/><path d="M9 4v14m6-12v14" stroke="currentColor" strokeWidth="1.5"/></svg> }].map((item) => (
              <button key={item.id} type="button" aria-label={item.label} onClick={() => { if (item.id === "mapa") { setScreen("map"); setSelectedMapPoint(null); setMapCenterRequest(null); setMessage(""); } else if (item.id === "perto" && discoveryTab === "perto") { refreshDiscoveryFromTab(); } else { setDiscoveryTab(item.id); } }} style={{ minWidth: "0", flex: "1 1 0", height: "39px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", border: "1px solid rgba(201,181,138,.62)", borderRadius: "999px", padding: "0 15px", background: discoveryTab === item.id ? "rgba(201,181,138,.16)" : "transparent", color: "#fff", cursor: "pointer", transition: "all .2s ease", boxShadow: discoveryTab === item.id ? "inset 0 0 12px rgba(201,181,138,.08)" : "none" }}>
                {item.icon}<span style={{ fontSize: "11px", fontWeight: discoveryTab === item.id ? 650 : 500, letterSpacing: ".2px" }}>{item.label}</span>
              </button>
            ))}
          </div>

          {/* BLOCO 5: STORIES MOON */}
          <section style={{ maxWidth: '760px', margin: '0 auto 20px', padding: '15px 14px 13px', border: '1px solid rgba(201,181,138,.20)', borderRadius: '18px', background: 'linear-gradient(145deg, rgba(201,181,138,.075), rgba(255,255,255,.018) 58%, rgba(0,0,0,.12))', boxShadow: '0 12px 34px rgba(0,0,0,.22)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '13px' }}>
              <div>
                <div style={{ color: '#f4ead7', fontSize: '11px', fontWeight: 700, letterSpacing: '2.1px' }}>CONEXÕES <span style={{ color: '#c9b58a' }}>MOON</span></div>
                <div style={{ color: '#a9a297', fontSize: '10px', marginTop: '5px' }}>Momentos compartilhados por 24 horas</div>
              </div>
              <button type="button" onClick={() => { openMoonStoryComposer(); }} style={{ border: '1px solid rgba(201,181,138,.5)', borderRadius: '999px', padding: '9px 12px', color: '#c9b58a', background: 'rgba(201,181,138,.07)', fontSize: '9px', letterSpacing: '1px', cursor: 'pointer' }}>＋ SEU STORY</button>
            </div>
            <div style={{ display: 'flex', gap: '14px', overflowX: 'auto', padding: '2px 2px 7px', scrollbarWidth: 'thin' }}>
              {(() => {
                const allGroups = [];
                [...moonStories].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()).forEach((story) => {
                  let group = allGroups.find((item) => item.user_id === story.user_id);
                  if (!group) { group = { user_id: story.user_id, author: story.author, authorPhoto: story.authorPhoto, stories: [] }; allGroups.push(group); }
                  group.stories.push(story);
                });
                allGroups.forEach((group) => group.stories.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()));
                const ownGroup = allGroups.find((group) => group.user_id === currentUserId);
                const otherGroups = allGroups.filter((group) => group.user_id !== currentUserId);
                const openGroup = (group) => {
                  if (!group?.stories?.length) return;
                  const firstUnseen = group.stories.find((story) => !moonStorySeenIds.includes(story.id));
                  openMoonStory(firstUnseen || group.stories[0]);
                };
                return <>
                  <div style={{ flex: '0 0 68px', width: '68px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                    <span role="button" tabIndex={0} aria-label={ownGroup ? 'Ver seus Stories' : 'Criar Story'} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); ownGroup ? openGroup(ownGroup) : openMoonStoryComposer(); } }} onClick={() => ownGroup ? openGroup(ownGroup) : openMoonStoryComposer()} style={{ display: 'block', flex: '0 0 auto', width: '60px', height: '60px', border: 0, padding: 0, background: 'transparent', cursor: 'pointer' }}>
                      <span style={{ position: 'relative', width: '60px', height: '60px', display: 'grid', placeItems: 'center', borderRadius: '50%', background: 'radial-gradient(circle at 35% 28%, #29251e 0%, #11100e 54%, #080808 100%)', boxShadow: 'inset 0 0 14px rgba(201,181,138,.06)' }}>
                        <span style={{ display: 'grid', placeItems: 'center', width: '54px', height: '54px', borderRadius: '50%', background: '#111', overflow: 'hidden', border: ownGroup && ownGroup.stories.every((story) => moonStorySeenIds.includes(story.id)) ? '2px solid #514a3b' : '2px solid rgba(201,181,138,.65)' }}>{ownGroup?.authorPhoto ? <img src={ownGroup.authorPhoto} alt="" {...protectedMediaProps} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} /> : <span style={{ color: '#c9b58a', fontSize: '19px' }}>{(ownGroup?.author?.name || 'M').slice(0, 1).toUpperCase()}</span>}</span>
                        {!ownGroup ? <svg aria-hidden="true" viewBox="0 0 58 58" width="58" height="58" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}><defs><filter id="moonStoryCrescentGlowOwn" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="2.2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter><mask id="moonStoryCrescentMaskOwn"><rect width="58" height="58" fill="black"/><circle cx="29" cy="29" r="17" fill="white"/><circle cx="37" cy="23" r="15" fill="black"/></mask></defs><circle cx="29" cy="29" r="17" fill="#E8D4A4" mask="url(#moonStoryCrescentMaskOwn)" filter="url(#moonStoryCrescentGlowOwn)"/></svg> : null}
                        <button type="button" aria-label="Adicionar Story" onClick={(event) => { event.stopPropagation(); openMoonStoryComposer(); }} style={{ position: 'absolute', right: '-2px', bottom: '-2px', width: '20px', height: '20px', display: 'grid', placeItems: 'center', borderRadius: '50%', background: '#d6bd80', color: '#100f0c', fontSize: '15px', lineHeight: 1, border: '2px solid #080808', boxShadow: '0 0 10px rgba(232,212,164,.3)', cursor: 'pointer' }}>＋</button>
                      </span>
                    </span>
                    <span style={{ display: 'block', maxWidth: '68px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: '10px', color: '#bcb5a8' }}>Seu Story</span>
                  </div>
                  {otherGroups.map((group) => {
                    const allSeen = group.stories.every((story) => moonStorySeenIds.includes(story.id));
                    return <button key={group.user_id} type="button" onClick={() => openGroup(group)} style={{ flex: '0 0 68px', width: '68px', border: 0, padding: 0, background: 'transparent', color: '#d8d0c3', cursor: 'pointer' }}>
                      <span style={{ position: 'relative', display: 'grid', placeItems: 'center', width: '60px', height: '60px', margin: '0 auto 6px', borderRadius: '50%', background: allSeen ? 'rgba(120,112,96,.12)' : 'radial-gradient(circle at 50% 50%, rgba(201,181,138,.13), rgba(8,8,8,.2) 72%)', boxShadow: allSeen ? 'none' : '0 0 12px rgba(201,181,138,.12)' }}>
                        <span style={{ display: 'grid', placeItems: 'center', width: '52px', height: '52px', borderRadius: '50%', background: '#111', overflow: 'hidden', border: allSeen ? '1.5px solid #514a3b' : '1.5px solid #d6bd80' }}>{group.authorPhoto ? <img src={group.authorPhoto} alt="" {...protectedMediaProps} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%', filter: allSeen ? 'saturate(.72)' : 'none' }} /> : <span style={{ color: '#c9b58a', fontSize: '19px' }}>{(group.author?.name || 'M').slice(0, 1).toUpperCase()}</span>}</span>
                        {!allSeen ? <svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" style={{ position: 'absolute', right: '-1px', bottom: '0px', overflow: 'visible', filter: 'drop-shadow(0 0 3px rgba(232,212,164,.75)) drop-shadow(0 0 7px rgba(201,181,138,.32))' }}><defs><mask id={`moonStoryCrescent-${group.user_id}`}><rect width="24" height="24" fill="black"/><circle cx="12" cy="12" r="10" fill="white"/><circle cx="17" cy="8" r="8.8" fill="black"/></mask></defs><circle cx="12" cy="12" r="10" fill="#E8D4A4" mask={`url(#moonStoryCrescent-${group.user_id})`}/></svg> : null}
                      </span>
                      <span style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: '10px', color: allSeen ? '#77736b' : '#d8d0c3' }}>{group.author?.name || 'MOON'}</span>
                      {group.stories.length > 1 ? <span style={{ color: '#81745a', fontSize: '8px' }}>{group.stories.length} Stories</span> : null}
                    </button>;
                  })}
                </>;
              })()}
              {moonStoriesLoading ? <div style={{ alignSelf: 'center', color: '#f4ead7', fontSize: '10px', padding: '0 12px' }}>Carregando Stories...</div> : null}
              {!moonStoriesLoading && moonStories.length === 0 ? <div style={{ alignSelf: 'center', minWidth: '170px', color: '#f4ead7', fontSize: '10px', lineHeight: 1.6 }}>Seu próximo momento pode começar aqui.</div> : null}
            </div>
            {moonStoryFeedback && !moonStoryComposerOpen && !moonStoryViewer ? <div role="status" style={{ color: '#c9b58a', fontSize: '10px', lineHeight: 1.5, marginTop: '8px' }}>{moonStoryFeedback}</div> : null}
          </section>

          {/* A atualização do Discovery agora acontece ao tocar novamente em Descobrir. */}

          {discoveryTab === "perto" && !locationSaved && (
            <div
              style={{
                maxWidth: "820px",
                margin: "0 auto 18px",
                padding: "14px 16px",
                border: "1px solid rgba(201,181,138,0.28)",
                borderRadius: "10px",
                background: "rgba(201,181,138,0.06)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                flexWrap: "wrap",
              }}
            >
              <div style={{ flex: "1 1 210px" }}>
                <div style={{ color: "#f4ead7", fontSize: "10px", letterSpacing: "1.4px", marginBottom: "5px" }}>
                  ATIVE SUA LOCALIZAÇÃO
                </div>
                <div style={{ color: "#8e877b", fontSize: "11px", lineHeight: "1.5" }}>
                  Você já pode usar o Discovery sem GPS. Ative a localização para priorizar pessoas próximas.
                </div>
              </div>
              <button
                type="button"
                onClick={handleUseLocation}
                disabled={locationLoading}
                style={{ border: "1px solid #c9b58a", borderRadius: "8px", background: "#15130f", color: "#c9b58a", padding: "10px 12px", fontSize: "9px", letterSpacing: "1px", cursor: locationLoading ? "wait" : "pointer" }}
              >
                {locationLoading ? "LOCALIZANDO..." : "PERMITIR LOCALIZAÇÃO"}
              </button>
            </div>
          )}

          <style>{`
            .moon-discovery-feed {
              width: 100%;
              max-width: 820px;
              margin: 0 auto;
              display: flex;
              flex-direction: column;
              gap: 26px;
            }
            .moon-discovery-post {
              width: 100%;
              min-height: auto;
              scroll-snap-align: start;
              scroll-snap-stop: always;
              background: rgba(8,8,8,0.92);
              border: 1px solid rgba(201,181,138,0.16);
              border-radius: 22px;
              overflow: hidden;
              box-shadow: 0 24px 70px rgba(0,0,0,0.34);
            }
            .moon-discovery-photo-stage {
              width: min(100%, 560px);
              aspect-ratio: 4 / 5;
              height: auto;
              min-height: 0;
              margin: 0 auto;
              background: #090909;
              position: relative;
              overflow: hidden;
              display: flex;
              align-items: center;
              justify-content: center;
            }
            .moon-discovery-photo-backdrop {
              position: absolute;
              inset: -28px;
              background-position: center;
              background-repeat: no-repeat;
              background-size: cover;
              filter: blur(24px);
              transform: scale(1.08);
              opacity: 0.38;
              pointer-events: none;
            }
            .moon-discovery-photo {
              position: relative;
              z-index: 1;
              width: auto;
              height: auto;
              max-width: 100%;
              max-height: 100%;
              object-fit: contain;
              display: block;
            }
            .moon-discovery-info {
              padding: 18px 20px 92px;
            }
            .moon-discovery-action-row {
              display: flex;
              align-items: center;
              gap: 18px;
              padding: 14px 20px 0;
            }
            .moon-discovery-action {
              border: none;
              background: transparent;
              color: #f4ead7;
              font-size: 27px;
              line-height: 1;
              padding: 4px 0;
              cursor: pointer;
            }
            .moon-discovery-action-message {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              width: 32px;
              height: 32px;
            }
            .moon-discovery-details {
              display: grid;
              gap: 9px;
              margin-top: 14px;
            }
            .moon-discovery-detail {
              display: flex;
              gap: 10px;
              align-items: flex-start;
              color: #9a9388;
              font-size: 11px;
              line-height: 1.5;
            }
            .moon-discovery-detail-label {
              min-width: 94px;
              color: #c9b58a;
              font-size: 8px;
              letter-spacing: 1.35px;
              padding-top: 2px;
            }
            .moon-discovery-detail-value {
              color: #d8d0c3;
              word-break: break-word;
            }
            .moon-discovery-more {
              border: none;
              background: transparent;
              color: #c9b58a;
              padding: 8px 0 0;
              font-size: 9px;
              letter-spacing: 1.4px;
              cursor: pointer;
            }
            @media (max-width: 699px) {
              .moon-discovery-feed {
                gap: 18px;
                scroll-snap-type: y proximity;
              }
              .moon-discovery-post {
                min-height: auto;
              }
              .moon-discovery-photo-stage {
                width: 100%;
                aspect-ratio: 4 / 5;
                height: auto;
                min-height: 0;
              }
              .moon-discovery-info {
                padding: 15px 16px 88px;
              }
              .moon-discovery-action-row {
                padding: 12px 16px 0;
              }
            }
            @media (min-width: 700px) {
              .moon-discovery-feed {
                scroll-snap-type: y proximity;
              }
              .moon-discovery-info {
                padding-left: 28px;
                padding-right: 28px;
              }
              .moon-discovery-action-row {
                padding-left: 28px;
                padding-right: 28px;
              }
            }
          `}</style>

          {/* RESULTADOS */}

          {discoveryTab === "feed" ? (
            <div style={{ width: "100%", maxWidth: "820px", margin: "0 auto", paddingBottom: "115px", display: "grid", gap: "18px" }}>
              <form onSubmit={(event) => { event.preventDefault(); publishMoonPost(); }} style={{ border: "1px solid rgba(201,181,138,0.2)", borderRadius: "16px", padding: "16px", background: "#0b0b0b" }}>
                <div style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "1.6px", marginBottom: "10px" }}>COMPARTILHE COM SUA LUA</div>
                <textarea value={newMoonPost} onChange={(event) => setNewMoonPost(event.target.value)} maxLength={2000} rows={3} placeholder="O que você quer compartilhar?" style={{ display: "block", width: "100%", resize: "vertical", boxSizing: "border-box", border: "1px solid #29251e", borderRadius: "10px", padding: "12px", background: "#080808", color: "#f4ead7", outline: "none", font: "inherit", fontSize: "13px" }} />
                {newMoonPostImagePreview ? <div style={{ position: "relative", marginTop: "12px", border: "1px solid #29251e", borderRadius: "12px", overflow: "hidden", background: "#050505" }}>
                  <img src={newMoonPostImagePreview} alt="Prévia da foto da publicação" style={{ display: "block", width: "100%", maxHeight: "360px", objectFit: "contain" }} />
                  <button type="button" onClick={() => { setNewMoonPostImage(null); setNewMoonPostImagePreview(""); }} aria-label="Remover foto" style={{ position: "absolute", top: "8px", right: "8px", border: "1px solid rgba(255,255,255,.2)", borderRadius: "50%", width: "34px", height: "34px", background: "rgba(0,0,0,.8)", color: "#fff", fontSize: "18px", cursor: "pointer" }}>×</button>
                </div> : null}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", flexWrap: "wrap", marginTop: "12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                    <label style={{ display: "inline-flex", alignItems: "center", gap: "7px", border: "1px solid #3a3326", borderRadius: "9px", padding: "9px 12px", color: "#c9b58a", fontSize: "10px", letterSpacing: ".5px", cursor: "pointer" }}>
                      <span aria-hidden="true">＋</span> ADICIONAR FOTO
                      <input type="file" accept="image/*" disabled={moonPostSubmitting} onChange={(event) => {
                        const file = event.target.files?.[0] || null;
                        event.target.value = "";
                        if (!file) return;
                        if (!file.type?.startsWith("image/")) { setMessage("Escolha um arquivo de imagem válido."); return; }
                        if (file.size > 8 * 1024 * 1024) { setMessage("A foto deve ter no máximo 8 MB."); return; }
                        setNewMoonPostImage(file);
                        setNewMoonPostImagePreview(URL.createObjectURL(file));
                      }} style={{ display: "none" }} />
                    </label>
                    <span style={{ color: "#f4ead7", fontSize: "10px" }}>{newMoonPost.length}/2000 · Foto até 8 MB</span>
                  </div>
                  <button type="submit" disabled={(!newMoonPost.trim() && !newMoonPostImage) || moonPostSubmitting} style={{ border: "1px solid #c9b58a", borderRadius: "9px", padding: "10px 16px", background: (newMoonPost.trim() || newMoonPostImage) ? "#c9b58a" : "#211f1a", color: (newMoonPost.trim() || newMoonPostImage) ? "#111" : "#77736b", fontSize: "10px", letterSpacing: "1px", fontWeight: 700, cursor: (newMoonPost.trim() || newMoonPostImage) ? "pointer" : "not-allowed", opacity: moonPostSubmitting ? .65 : 1 }}>{moonPostSubmitting ? "PUBLICANDO..." : "PUBLICAR"}</button>
                </div>
              </form>
              {showFollowSuggestions && nearbyProfiles.filter((profile) => profile?.id && profile.id !== currentUserId && !followStates[profile.id] && followSuggestionProfileIds.includes(profile.id)).length > 0 ? (
                <section style={{ border: "1px solid rgba(201,181,138,.16)", borderRadius: "14px", padding: "14px", background: "#0b0b0b" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", marginBottom: "12px" }}>
                    <div>
                      <div style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "1.5px" }}>PESSOAS PARA CONHECER</div>
                      <div style={{ color: "#f4ead7", fontSize: "10px", marginTop: "4px" }}>Novas conexões para descobrir</div>
                    </div>
                    <button type="button" onClick={() => setShowFollowSuggestions(false)} aria-label="Ocultar sugestões por enquanto" style={{ width: "30px", height: "30px", border: "1px solid #29251e", borderRadius: "50%", background: "transparent", color: "#f4ead7", cursor: "pointer", fontSize: "16px" }}>×</button>
                  </div>
                  <div style={{ display: "flex", gap: "10px", overflowX: "auto", paddingBottom: "3px" }}>
                    {nearbyProfiles.filter((profile) => profile?.id && profile.id !== currentUserId && !followStates[profile.id] && followSuggestionProfileIds.includes(profile.id)).slice(0, 3).map((profile) => (
                      <div key={profile.id} style={{ flex: "0 0 142px", width: "142px", minWidth: "0", border: "1px solid #24211b", borderRadius: "11px", overflow: "hidden", background: "#080808" }}>
                        <button type="button" onClick={() => openProfileDetails(profile)} style={{ display: "block", width: "100%", border: 0, padding: 0, background: "transparent", color: "#f4ead7", cursor: "pointer", textAlign: "left" }}>
                          {profile.photoUrl || profile.photoUrls?.[0] ? <img src={profile.photoUrl || profile.photoUrls?.[0]} alt="" {...protectedMediaProps} style={{ width: "100%", height: "118px", objectFit: "cover", display: "block" }} /> : <div style={{ width: "100%", height: "118px", display: "grid", placeItems: "center", background: "#17140f", color: "#c9b58a", fontSize: "30px" }}>{(profile.name || "M").slice(0, 1).toUpperCase()}</div>}
                          <div style={{ padding: "9px 9px 4px" }}>
                            <strong style={{ display: "block", fontSize: "11px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{(profile.name || "Perfil").split(" ")[0]}{Number.isInteger(calculateAge(profile.birth_date)) ? `, ${calculateAge(profile.birth_date)}` : ""}</strong>
                            <span style={{ display: "block", marginTop: "4px", color: "#f4ead7", fontSize: "9px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{profile.city || "Conheça este perfil"}</span>
                          </div>
                        </button>
                        <button type="button" disabled={followActionLoading} onClick={() => toggleFollowProfile(profile)} style={{ display: "block", width: "calc(100% - 18px)", margin: "8px 9px 9px", border: "1px solid rgba(201,181,138,.45)", borderRadius: "8px", padding: "8px 5px", background: "#c9b58a", color: "#111", fontSize: "9px", fontWeight: 700, letterSpacing: ".6px", cursor: followActionLoading ? "wait" : "pointer", opacity: followActionLoading ? .65 : 1 }}>+ SEGUIR</button>
                      </div>
                    ))}
                  </div>
                </section>
              ) : null}
              {moonFeedLoading ? (
                <div style={{ textAlign: "center", padding: "50px 20px", color: "#f4ead7", fontSize: "11px", letterSpacing: "1.5px" }}>CARREGANDO SEU FEED...</div>
              ) : moonFeedError ? (
                <div style={{ textAlign: "center", padding: "28px 20px", border: "1px solid #3a2925", borderRadius: "14px", background: "#0b0b0b", color: "#d6a79b", fontSize: "12px", lineHeight: 1.7 }}>{moonFeedError}</div>
              ) : moonFeedPosts.length === 0 ? (
                <div style={{ textAlign: "center", padding: "48px 24px", border: "1px solid #191919", borderRadius: "16px", background: "#0b0b0b" }}>
                  <div style={{ color: "#c9b58a", fontSize: "13px", letterSpacing: "2px", marginBottom: "10px" }}>SUA LUA AINDA ESTÁ COMEÇANDO</div>
                  <div style={{ color: "#f4ead7", fontSize: "12px", lineHeight: 1.7, maxWidth: "420px", margin: "0 auto 18px" }}>As publicações recentes aparecerão aqui. Você também pode compartilhar sua primeira publicação acima.</div>
                  <button type="button" onClick={() => setDiscoveryTab("perto")} style={{ border: "1px solid #c9b58a", borderRadius: "9px", background: "transparent", color: "#c9b58a", padding: "11px 16px", fontSize: "10px", letterSpacing: "1px", cursor: "pointer" }}>DESCOBRIR PESSOAS</button>
                </div>
              ) : moonFeedPosts.map((post) => {
                const author = post.author || {};
                const authorPhoto = author.photoUrl || "";
                const onlineStatus = getOnlineStatus(author.last_active_at);
                const postComments = post.comments || [];
                return <article key={post.id} style={{ border: "1px solid rgba(201,181,138,0.16)", borderRadius: "16px", overflow: "hidden", background: "#0b0b0b" }}>
                  <button type="button" onClick={() => openProfileDetails({ ...author, id: post.user_id })} style={{ display: "flex", alignItems: "center", gap: "11px", width: "100%", padding: "14px 16px", textAlign: "left", border: 0, borderBottom: "1px solid #1d1a15", background: "transparent", color: "#f4ead7", cursor: "pointer" }}>
                    {authorPhoto ? <img src={authorPhoto} alt="" {...protectedMediaProps} style={{ width: "42px", height: "42px", borderRadius: "50%", objectFit: "cover", border: "1px solid #554a32" }} /> : <span style={{ width: "42px", height: "42px", borderRadius: "50%", display: "grid", placeItems: "center", background: "#211e18", color: "#c9b58a", fontSize: "14px" }}>{(author.name || "M").slice(0,1).toUpperCase()}</span>}
                    <span style={{ minWidth: 0, flex: 1 }}>
                      <strong style={{ display: "block", fontSize: "13px", fontWeight: 600 }}>{author.name || "Perfil MOON"}</strong>
                      <span style={{ display: "flex", alignItems: "center", gap: "5px", marginTop: "4px", color: "#f4ead7", fontSize: "10px" }}>
                        <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: onlineStatus === "ONLINE" ? "#45c982" : "#666", display: "inline-block" }} />
                        {onlineStatus === "ONLINE" ? "Online agora" : onlineStatus || "Offline"} · {post.created_at ? new Date(post.created_at).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" }) : "Agora"}
                      </span>
                    </span>
                    <span style={{ color: "#c9b58a", fontSize: "10px", letterSpacing: "1px" }}>VER PERFIL ↗</span>
                  </button>
                  {post.user_id === currentUserId ? <div style={{ display: "flex", justifyContent: "flex-end", padding: "8px 14px 0" }}>
                    <button type="button" disabled={Boolean(moonPostDeleting[post.id])} onClick={() => deleteMoonPost(post)} style={{ border: "1px solid rgba(224,110,110,.38)", borderRadius: "8px", padding: "7px 10px", background: "rgba(100,25,25,.16)", color: "#e6a0a0", fontSize: "10px", letterSpacing: ".5px", cursor: moonPostDeleting[post.id] ? "wait" : "pointer", opacity: moonPostDeleting[post.id] ? .6 : 1 }}>{moonPostDeleting[post.id] ? "EXCLUINDO..." : "🗑 EXCLUIR PUBLICAÇÃO"}</button>
                  </div> : null}
                  {post.image_url ? <img src={post.image_url} alt="Publicação" {...protectedMediaProps} style={{ display: "block", width: "100%", maxHeight: "620px", objectFit: "contain", background: "#050505" }} /> : null}
                  {post.content ? <div style={{ padding: "15px 16px 8px", color: "#e4ded3", fontSize: "14px", lineHeight: 1.7, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}><button type="button" onClick={() => openProfileDetails({ ...author, id: post.user_id })} style={{ padding: 0, marginRight: "6px", border: 0, background: "transparent", color: "#c9b58a", font: "inherit", fontWeight: 700, cursor: "pointer" }}>{author.name || "Perfil MOON"}</button>{post.content}</div> : null}
                  <div style={{ padding: "10px 16px 14px", display: "flex", alignItems: "center", gap: "18px", borderBottom: "1px solid #1d1a15" }}>
                    <button type="button" disabled={Boolean(moonPostLikeLoading[post.id])} onClick={() => toggleMoonPostLike(post)} aria-pressed={Boolean(post.likedByMe)} style={{ display: "inline-flex", alignItems: "center", gap: "7px", border: 0, background: "transparent", color: post.likedByMe ? "#e99a9a" : "#c9b58a", padding: "4px 0", cursor: "pointer", fontSize: "12px" }}>
                      <span style={{ fontSize: "20px", lineHeight: 1 }}>{post.likedByMe ? "♥" : "♡"}</span> {post.likesCount || 0} curtidas
                    </button>
                    <button type="button" onClick={() => setMoonPostCommentsOpen((current) => ({ ...current, [post.id]: !current[post.id] }))} style={{ display: "inline-flex", alignItems: "center", gap: "7px", border: 0, background: "transparent", color: "#c9b58a", padding: "4px 0", cursor: "pointer", fontSize: "12px" }}>
                      <span aria-hidden="true" style={{ fontSize: "14px", lineHeight: 1 }}>◌</span> {postComments.length} comentários
                    </button>
                  </div>
                  {moonPostCommentsOpen[post.id] ? <div style={{ padding: "12px 16px 16px", display: "grid", gap: "12px" }}>
                    {postComments.length ? <div style={{ display: "grid", gap: "10px" }}>
                      {postComments.map((comment) => <div key={comment.id} style={{ color: "#d9d1c3", fontSize: "12px", lineHeight: 1.6, overflowWrap: "anywhere" }}>
                        <button type="button" onClick={() => openProfileDetails({ ...comment.author, id: comment.user_id })} style={{ border: 0, padding: 0, marginRight: "6px", background: "transparent", color: "#c9b58a", fontWeight: 700, cursor: "pointer" }}>{comment.author?.name || "Perfil MOON"}</button>{comment.content}
                      </div>)}
                    </div> : <div style={{ color: "#f4ead7", fontSize: "11px" }}>Ainda não há comentários. Seja o primeiro.</div>}
                    <form onSubmit={(event) => { event.preventDefault(); submitMoonPostComment(post); }} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                      <input value={moonPostCommentDrafts[post.id] || ""} onChange={(event) => setMoonPostCommentDrafts((current) => ({ ...current, [post.id]: event.target.value }))} maxLength={1000} placeholder="Escreva um comentário..." style={{ flex: 1, minWidth: 0, border: "1px solid #302a20", borderRadius: "9px", padding: "11px", background: "#080808", color: "#f4ead7", font: "inherit", fontSize: "12px" }} />
                      <button type="submit" disabled={!(moonPostCommentDrafts[post.id] || "").trim() || Boolean(moonPostCommentLoading[post.id])} style={{ border: "1px solid #c9b58a", borderRadius: "9px", padding: "10px 12px", background: "#c9b58a", color: "#111", fontSize: "10px", fontWeight: 700, cursor: "pointer", opacity: moonPostCommentLoading[post.id] ? .6 : 1 }}>{moonPostCommentLoading[post.id] ? "..." : "ENVIAR"}</button>
                    </form>
                  </div> : null}
                </article>;
              })}
            </div>
          ) : discoveryLoading ? (
            <div
              style={{
                textAlign: "center",
                padding: "70px 20px",
                color: "#f4ead7",
                letterSpacing: "2px",
                fontSize: "11px",
              }}
            >
              PROCURANDO PESSOAS...
            </div>
          ) : nearbyProfiles.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "70px 20px",
                border: "1px solid #191919",
                background: "#0b0b0b",
              }}
            >
              <p
                style={{
                  color: "#f4ead7",
                  fontSize: "18px",
                  letterSpacing: "3px",
                  marginBottom: "15px",
                }}
              >
                NADA POR AQUI
              </p>
              <p
                style={{
                  color: "#f4ead7",
                  fontSize: "12px",
                  lineHeight: "1.7",
                  maxWidth: "400px",
                  margin: "0 auto",
                }}
              >
                Ainda não encontramos pessoas próximas de você. Quando alguém entrar na sua região, ela aparecerá aqui.
              </p>
            </div>
          ) : (
            <div
              className="moon-discovery-feed"
              style={{
                paddingBottom: "115px",
              }}
            >
              {nearbyProfiles
                .filter((profile) => {
                  const age = calculateAge(profile.birth_date);
                  const ageFilterActive = minAge !== 18 || maxAge !== 65;
                  const matchesAge =
                    !ageFilterActive ||
                    (Number.isInteger(age) && age >= minAge && age <= maxAge);
                  const matchesIdentity =
                    identityFilter.length === 0 || identityFilter.includes(profile.gender);
                  const matchesSexuality =
                    sexualityFilter.length === 0 || sexualityFilter.includes(profile.sexuality);
                  const matchesPosition =
                    positionFilter.length === 0 || positionFilter.includes(profile.position);
                  const matchesAvailability =
                    availabilityFilter.length === 0 || availabilityFilter.includes(profile.availability);
                  const matchesIntention =
                    filterDraftIntention.length === 0 ||
                    (Array.isArray(profile.intention) &&
                      filterDraftIntention.some((item) => profile.intention.includes(item)));
                  const matchesHabits =
                    filterDraftHabits.length === 0 ||
                    (Array.isArray(profile.habits) &&
                      filterDraftHabits.some((item) => profile.habits.includes(item)));
                  const matchesHobbies =
                    filterDraftHobbies.length === 0 ||
                    (Array.isArray(profile.hobbies) &&
                      filterDraftHobbies.some((item) => profile.hobbies.includes(item)));
                  const matchesPersonality =
                    filterDraftPersonality.length === 0 ||
                    (Array.isArray(profile.personality) &&
                      filterDraftPersonality.some((item) => profile.personality.includes(item)));
                  const matchesRelationship =
                    filterDraftRelationship.length === 0 ||
                    (Array.isArray(profile.relationship) &&
                      filterDraftRelationship.some((item) => profile.relationship.includes(item)));
                  const matchesInterests =
                    filterDraftInterests.length === 0 ||
                    (Array.isArray(profile.interests) &&
                      filterDraftInterests.some((item) => profile.interests.includes(item)));
                  const matchesLanguages =
                    filterDraftLanguages.length === 0 ||
                    (Array.isArray(profile.languages) &&
                      filterDraftLanguages.some((item) => profile.languages.includes(item)));

                  return (
                    matchesAge &&
                    matchesIdentity &&
                    matchesSexuality &&
                    matchesPosition &&
                    matchesAvailability &&
                    matchesIntention &&
                    matchesHabits &&
                    matchesHobbies &&
                    matchesPersonality &&
                    matchesRelationship &&
                    matchesInterests &&
                    matchesLanguages
                  );
                })
                .map((profile, profileIndex, filteredProfiles) => {
                  const status = getOnlineStatus(profile.last_active_at);
                  const photosForPost =
                    Array.isArray(profile.photoUrls) && profile.photoUrls.length > 0
                      ? profile.photoUrls
                      : profile.photoUrl
                        ? [profile.photoUrl]
                        : [];
                  const currentPhotoIndex = Math.min(
                    discoveryPhotoIndexes[profile.id] || 0,
                    Math.max(0, photosForPost.length - 1)
                  );
                  const isExpanded = expandedDiscoveryProfiles.includes(profile.id);
                  const isLiked = likedDiscoveryProfileIds.includes(profile.id);

                  const infoItems = [
                    ["IDENTIDADE", profile.gender],
                    ["SEXUALIDADE", profile.sexuality],
                    ["POSIÇÃO", profile.position],
                    ["DISPONIBILIDADE", profile.availability],
                    ["PROFISSÃO", profile.profession],
                    ["ESTUDOS", profile.education],
                    ["INTENÇÃO", profile.intention],
                    ["VÍCIOS", profile.habits],
                    ["HOBBIES", profile.hobbies],
                    ["PERSONALIDADE", profile.personality],
                    ["RELACIONAMENTO", profile.relationship],
                    ["INTERESSES", profile.interests],
                    ["IDIOMAS", profile.languages],
                  ]
                    .map(([label, value]) => {
                      const normalized = Array.isArray(value)
                        ? value.filter(Boolean).join(", ")
                        : String(value || "").trim();
                      return normalized ? [label, normalized] : null;
                    })
                    .filter(Boolean);

                  const visibleInfoItems = isExpanded ? infoItems : infoItems.slice(0, 4);
                  let discoverySwipeStartX = null;
                  let discoverySwipeStartY = null;

                  return (
                    <React.Fragment key={profile.id}>
                      <article className="moon-discovery-post">
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: "12px",
                            padding: "14px 18px",
                            borderBottom: "1px solid rgba(201,181,138,0.10)",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                              minWidth: 0,
                            }}
                          >
                            <span
                              style={{
                                width: "7px",
                                height: "7px",
                                borderRadius: "50%",
                                background: status === "ATIVO AGORA" ? "#8fbd72" : "#625f59",
                                boxShadow:
                                  status === "ATIVO AGORA"
                                    ? "0 0 10px rgba(143,189,114,0.45)"
                                    : "none",
                                flexShrink: 0,
                              }}
                            />
                            <span
                              style={{
                                color: "#f4ead7",
                                fontSize: "13px",
                                fontWeight: 600,
                                letterSpacing: "0.6px",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {(profile.name || "Sem nome").split(" ")[0]}
                            </span>
                            <span
                              style={{
                                color: "#f4ead7",
                                fontSize: "9px",
                                letterSpacing: "1px",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {status || ""}
                            </span>
                          </div>
                        </div>

                        <div
                          className="moon-discovery-photo-stage"
                          role="button"
                          tabIndex={0}
                          aria-label={`Abrir perfil de ${profile.name || "usuário"}`}
                          onClick={() => openProfileDetails(profile)}
                          onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openProfileDetails(profile); } }}
                          onTouchStart={(event) => {
                            if (photosForPost.length <= 1) return;
                            const touch = event.touches?.[0];
                            if (!touch) return;
                            discoverySwipeStartX = touch.clientX;
                            discoverySwipeStartY = touch.clientY;
                          }}
                          onTouchEnd={(event) => {
                            if (photosForPost.length <= 1 || discoverySwipeStartX === null) return;

                            const touch = event.changedTouches?.[0];
                            if (!touch) return;

                            const deltaX = touch.clientX - discoverySwipeStartX;
                            const deltaY = touch.clientY - discoverySwipeStartY;
                            const minimumSwipeDistance = 45;

                            discoverySwipeStartX = null;
                            discoverySwipeStartY = null;

                            if (Math.abs(deltaX) < minimumSwipeDistance || Math.abs(deltaX) <= Math.abs(deltaY)) {
                              return;
                            }

                            setDiscoveryPhotoIndexes((current) => ({
                              ...current,
                              [profile.id]:
                                deltaX < 0
                                  ? (currentPhotoIndex + 1) % photosForPost.length
                                  : (currentPhotoIndex - 1 + photosForPost.length) % photosForPost.length,
                            }));
                          }}
                          style={{ touchAction: photosForPost.length > 1 ? "pan-y" : "auto" }}
                        >
                          {photosForPost.length > 0 ? (
                            <>
                              <div
                                className="moon-discovery-photo-backdrop"
                                aria-hidden="true"
                                style={{
                                  backgroundImage: `url(${photosForPost[currentPhotoIndex]})`,
                                }}
                              />
                              <img
                                className="moon-discovery-photo"
                                src={photosForPost[currentPhotoIndex]}
                                alt={profile.name || "Perfil MOON"}
                                {...protectedMediaProps}
                              />
                            </>
                          ) : (
                            <div
                              style={{
                                width: "100%",
                                height: "100%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "#3b3832",
                                fontSize: "45px",
                                letterSpacing: "5px",
                              }}
                            >
                              MOON
                            </div>
                          )}

                          {photosForPost.length > 1 && (
                            <div
                              aria-hidden="true"
                              style={{
                                position: "absolute",
                                top: "14px",
                                left: "50%",
                                transform: "translateX(-50%)",
                                display: "flex",
                                alignItems: "center",
                                gap: "5px",
                                zIndex: 2,
                                pointerEvents: "none",
                              }}
                            >
                              {photosForPost.map((_, index) => (
                                <span
                                  key={index}
                                  style={{
                                    width: index === currentPhotoIndex ? "16px" : "5px",
                                    height: "5px",
                                    borderRadius: "50%",
                                    background:
                                      index === currentPhotoIndex ? "#f4ead7" : "rgba(244,234,215,0.45)",
                                    transition: "all 0.2s ease",
                                  }}
                                />
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="moon-discovery-action-row" style={{ flexWrap: "wrap" }}>
                          <button type="button" onClick={() => toggleFollowProfile(profile)} disabled={followActionLoading || profile.id === currentUserId} aria-label={followStates[profile.id] ? "Deixar de seguir perfil" : "Seguir perfil"} style={{ minHeight: "36px", border: followStates[profile.id] ? "1px solid #c9b58a" : "1px solid rgba(201,181,138,0.45)", borderRadius: "9px", padding: "0 14px", background: followStates[profile.id] ? "transparent" : "#c9b58a", color: followStates[profile.id] ? "#c9b58a" : "#111", fontSize: "10px", fontWeight: 700, letterSpacing: "0.8px", cursor: followActionLoading ? "wait" : "pointer", opacity: followActionLoading ? 0.65 : 1 }}>{followStates[profile.id] ? "✓ SEGUINDO" : (followsMeStates[profile.id] ? "SEGUIR DE VOLTA" : "+ SEGUIR")}</button>
                          <button
                            type="button"
                            className="moon-discovery-action"
                            aria-label="Curtir perfil"
                            onClick={async () => {
                              await handleLike(profile.id, profile);
                              setLikedDiscoveryProfileIds((current) =>
                                current.includes(profile.id) ? current : [...current, profile.id]
                              );
                            }}
                          >
                            {isLiked ? "♥" : "♡"}
                          </button>
                          <button
                            type="button"
                            className="moon-discovery-action moon-discovery-action-message"
                            aria-label="Enviar mensagem"
                            title="Enviar mensagem"
                            onClick={() => handleChat(profile, "inside")}
                          >
                            <svg
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                            >
                              <path
                                d="M20 11.5C20 15.64 16.42 19 12 19C10.78 19 9.63 18.75 8.62 18.3L4 20L5.45 16.05C4.54 14.83 4 13.34 4 11.5C4 7.36 7.58 4 12 4C16.42 4 20 7.36 20 11.5Z"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <path
                                d="M8.5 11.5H8.51M12 11.5H12.01M15.5 11.5H15.51"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                              />
                            </svg>
                          </button>
                        </div>

                        <div className="moon-discovery-info">
                          <div
                            style={{
                              display: "flex",
                              alignItems: "baseline",
                              gap: "8px",
                            }}
                          >
                            <strong
                              style={{
                                color: "#f4ead7",
                                fontSize: "13px",
                                letterSpacing: "0.6px",
                              }}
                            >
                              {(profile.name || "Sem nome").split(" ")[0]}
                            </strong>
                            {profile.birth_date && (
                              <span style={{ color: "#f4ead7", fontSize: "10px" }}>
                                {Number.isInteger(calculateAge(profile.birth_date)) ? `${calculateAge(profile.birth_date)} anos` : "Idade não informada"}
                              </span>
                            )}
                          </div>

                          <div className="moon-discovery-details">
                            {visibleInfoItems.map(([label, value]) => (
                              <div className="moon-discovery-detail" key={label}>
                                <span className="moon-discovery-detail-label">{label}</span>
                                <span className="moon-discovery-detail-value">{value}</span>
                              </div>
                            ))}
                          </div>

                          {infoItems.length > 4 && (
                            <button
                              type="button"
                              className="moon-discovery-more"
                              onClick={() =>
                                setExpandedDiscoveryProfiles((current) =>
                                  current.includes(profile.id)
                                    ? current.filter((id) => id !== profile.id)
                                    : [...current, profile.id]
                                )
                              }
                            >
                              {isExpanded ? "LER MENOS" : "LER MAIS"}
                            </button>
                          )}
                        </div>
                      </article>

                      {activeAdvertisements.length > 0 &&
                        activeAdvertisements.filter((advertisement) => {
                          const frequency = Math.max(1, Number(advertisement.display_frequency) || 8);
                          return (profileIndex + 1) % frequency === 0 ||
                            (profileIndex === filteredProfiles.length - 1 && filteredProfiles.length < frequency);
                        }).map((advertisement) => (
                          <article
                            key={`advertisement-${advertisement.id}-${profile.id}`}
                            className="moon-discovery-post"
                            style={{ minHeight: "auto" }}
                          >
                            <div
                              style={{
                                width: "100%",
                                minHeight: "min(55vh, 620px)",
                                background: "#101010",
                                position: "relative",
                                overflow: "hidden",
                              }}
                            >
                              {advertisement.image_url ? (
                                <img
                                  src={advertisement.image_url}
                                  alt={advertisement.company_name || "Publicidade MOON"}
                                  style={{ width: "100%", height: "100%", minHeight: "min(55vh, 620px)", objectFit: "cover", display: "block" }}
                                  {...protectedMediaProps}
                                />
                              ) : (
                                <div style={{ width: "100%", minHeight: "min(55vh, 620px)", display: "flex", alignItems: "center", justifyContent: "center", color: "#3b3832", fontSize: "30px", letterSpacing: "4px" }}>
                                  MOON
                                </div>
                              )}
                              <span
                                style={{
                                  position: "absolute",
                                  left: "14px",
                                  top: "14px",
                                  background: "#050505",
                                  border: "1px solid #c9b58a",
                                  color: "#c9b58a",
                                  padding: "6px 9px",
                                  fontSize: "8px",
                                  letterSpacing: "1.5px",
                                }}
                              >
                                PUBLICIDADE
                              </span>
                            </div>
                            <div style={{ padding: "18px 20px 26px" }}>
                              <div style={{ color: "#c9b58a", fontSize: "9px", letterSpacing: "1.5px", marginBottom: "7px" }}>
                                {advertisement.company_name}
                              </div>
                              <h2 style={{ margin: 0, color: "#f4ead7", fontSize: "19px", fontWeight: "400", letterSpacing: "1px" }}>
                                {advertisement.title}
                              </h2>
                              {advertisement.description && (
                                <p style={{ margin: "10px 0 0", color: "#f4ead7", fontSize: "11px", lineHeight: "1.5" }}>
                                  {advertisement.description}
                                </p>
                              )}
                              <button
                                type="button"
                                onClick={() => {
                                  if (!advertisement.destination_url) return;
                                  try {
                                    const url = new URL(advertisement.destination_url);
                                    if (["http:", "https:"].includes(url.protocol)) {
                                      window.open(url.href, "_blank", "noopener,noreferrer");
                                    }
                                  } catch {
                                    setMessage("O link desta publicidade é inválido.");
                                  }
                                }}
                                disabled={!advertisement.destination_url}
                                style={{
                                  width: "100%",
                                  marginTop: "14px",
                                  minHeight: "42px",
                                  border: "1px solid rgba(214,185,125,0.30)",
                                  background: "rgba(214,185,125,0.05)",
                                  color: "#d6b97d",
                                  fontSize: "9px",
                                  fontWeight: 600,
                                  letterSpacing: "1.5px",
                                  cursor: advertisement.destination_url ? "pointer" : "default",
                                  opacity: advertisement.destination_url ? 1 : 0.5,
                                }}
                              >
                                {advertisement.cta_text || "SAIBA MAIS"} ↗
                              </button>
                            </div>
                          </article>
                        ))}
                    </React.Fragment>
                  );
                })}
            </div>
          )}

          {message && (
            <p
              style={{
                textAlign:
                  "center",
                color:
                  "#c9b58a",
                fontSize:
                  "11px",
                marginTop:
                  "25px",
              }}
            >
              {message}
            </p>
          )}

          {reportTarget && (
            <div
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 5000,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "20px",
                background: "rgba(0,0,0,0.82)",
                backdropFilter: "blur(8px)",
              }}
            >
              <div
                style={{
                  width: "100%",
                  maxWidth: "430px",
                  padding: "24px",
                  background: "#0b0b0b",
                  border: "1px solid #292929",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.55)",
                }}
              >
                <p
                  style={{
                    margin: "0 0 8px",
                    color: "#f4ead7",
                    fontSize: "16px",
                    letterSpacing: "2px",
                  }}
                >
                  {reportDescription.startsWith("Denúncia contextual") ? "RELATAR MENSAGEM" : "DENUNCIAR PERFIL"}
                </p>

                <p
                  style={{
                    margin: "0 0 20px",
                    color: "#f4ead7",
                    fontSize: "11px",
                    lineHeight: "1.6",
                  }}
                >
                  {reportDescription.startsWith("Denúncia contextual")
                    ? "Conte pra gente o que aconteceu com essa mensagem."
                    : `Por que você quer denunciar ${reportTarget.name || "este perfil"}?`}
                </p>

                <div
                  style={{
                    display: "grid",
                    gap: "8px",
                  }}
                >
                  {(reportDescription.startsWith("Denúncia contextual")
                    ? [
                        "Fui ofendido",
                        "Fui assediado",
                        "Fui humilhado",
                        "Recebi algo que não queria",
                        "Me senti ameaçado",
                        "Outro",
                      ]
                    : [
                        "Perfil falso",
                        "Conteúdo inadequado",
                        "Assédio ou comportamento abusivo",
                        "Spam ou publicidade",
                        "Outro motivo",
                      ]
                  ).map((reason) => (
                    <button
                      key={reason}
                      type="button"
                      onClick={() => setReportReason(reason)}
                      style={{
                        width: "100%",
                        minHeight: "42px",
                        padding: "10px 12px",
                        textAlign: "left",
                        border: reportReason === reason
                          ? "1px solid #c9b58a"
                          : "1px solid #292929",
                        background: reportReason === reason
                          ? "#15130f"
                          : "#0b0b0b",
                        color: reportReason === reason
                          ? "#f4ead7"
                          : "#77736b",
                        fontSize: "10px",
                        letterSpacing: "0.7px",
                        cursor: "pointer",
                      }}
                    >
                      {reason}
                    </button>
                  ))}
                </div>

                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                    marginTop: "20px",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setReportTarget(null);
                      setReportReason("");
                      setReportDescription("");
                      setContextualReportMessageId(null);
                      setReportSubmitting(false);
                    }}
                    style={{
                      flex: 1,
                      height: "42px",
                      border: "1px solid #292929",
                      background: "transparent",
                      color: "#f4ead7",
                      fontSize: "9px",
                      letterSpacing: "1.5px",
                      cursor: "pointer",
                    }}
                  >
                    CANCELAR
                  </button>

                  <button
                    type="button"
                    onClick={() => handleReport(reportTarget)}
                    disabled={!reportReason || reportSubmitting}
                    style={{
                      flex: 1,
                      height: "42px",
                      border: "1px solid #c9b58a",
                      background: reportReason ? "#c9b58a" : "transparent",
                      color: reportReason ? "#050505" : "#555149",
                      fontSize: "9px",
                      letterSpacing: "1.5px",
                      cursor: reportReason && !reportSubmitting ? "pointer" : "not-allowed",
                      opacity: reportReason && !reportSubmitting ? 1 : 0.65,
                    }}
                  >
                    {reportSubmitting ? "ENVIANDO..." : "ENVIAR DENÚNCIA"}
                  </button>
                </div>
              </div>
            </div>
          )}

          {!selectedProfile && screen !== "map" && (
            <>

                        {/* NAVEGAÇÃO INFERIOR · ESTILO FLUTUANTE MOON */}
                        <div
                          style={{
                            position: "fixed",
                            left: "50%",
                            bottom: "max(12px, env(safe-area-inset-bottom))",
                            transform: "translateX(-50%)",
                            width: "min(440px, calc(100vw - 28px))",
                            height: "76px",
                            zIndex: 2000,
                            padding: "0 12px",
                            boxSizing: "border-box",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            border: "1px solid rgba(201,181,138,.34)",
                            borderRadius: "28px",
                            background: "rgba(8,8,8,.94)",
                            backdropFilter: "blur(24px)",
                            WebkitBackdropFilter: "blur(24px)",
                            boxShadow: "0 14px 42px rgba(0,0,0,.58), inset 0 1px 0 rgba(255,255,255,.035)",
                          }}
                        >
                          {[
                            ["profile", "Perfil"],
                            ["conversations", "Conversas"],
                            ["likes", "Curtidas"],
                            ["events", "Eventos"],
                          ].map(([target, label], index) => {
                            const active =
                              (target === "profile" && screen === "profile") ||
                              (target === "conversations" && screen === "conversations") ||
                              (target === "likes" && screen === "likes") ||
                              (target === "events" && screen === "events");
                            const badgeCount = target === "likes" ? notificationCount.like : target === "conversations" ? notificationCount.message : 0;
                            return (
                              <button
                                key={target}
                                type="button"
                                title={label}
                                aria-label={label}
                                aria-current={active ? "page" : undefined}
                                onClick={() => {
                                  setMessage("");
                                  if (target === "profile") {
                                    setSelectedProfile(null);
                                    setProfileEditMode(false);
                                    setScreen("profile");
                                  } else if (target === "likes") {
                                    handleOpenLikes();
                                  } else if (target === "events") {
                                    setSelectedProfile(null);
                                    setEventsIntroActive(true);
                                    setScreen("events");
                                    loadPublicEvents();
                                  } else {
                                    handleOpenConversations();
                                  }
                                }}
                                style={{
                                  position: "absolute",
                                  left: target === "profile" ? "10%" : target === "conversations" ? "30%" : target === "likes" ? "70%" : "90%",
                                  top: "50%",
                                  transform: "translate(-50%, -50%)",
                                  width: "54px",
                                  height: "58px",
                                  flex: "0 0 54px",
                                  display: "grid",
                                  placeItems: "center",
                                  border: 0,
                                  borderRadius: "18px",
                                  background: active ? "rgba(201,181,138,.10)" : "transparent",
                                  color: active ? "#e5d2aa" : "#a99b7d",
                                  cursor: "pointer",
                                  transition: "all .22s ease",
                                }}
                              >
                                <svg width="23" height="23" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ filter: active ? "drop-shadow(0 0 7px rgba(201,181,138,.38))" : "none" }}>
                                  {target === "profile" ? <><circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.7"/><path d="M4.8 20c.7-3.5 3.2-5.3 7.2-5.3s6.5 1.8 7.2 5.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></> : target === "conversations" ? <><path d="M4 5.5h16v11H9l-5 3v-14Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/><path d="M8 10h8m-8 3h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></> : target === "likes" ? <path d="M20.5 8.8c0 4.3-8.5 10-8.5 10s-8.5-5.7-8.5-10A4.5 4.5 0 0 1 12 6.2a4.5 4.5 0 0 1 8.5 2.6Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/> : <><rect x="3.5" y="5" width="17" height="15" rx="2" stroke="currentColor" strokeWidth="1.7"/><path d="M7.5 3.5v3m9-3v3M3.5 9h17" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></>}
                                </svg>
                                {badgeCount > 0 && (
                                  <span style={{ position: "absolute", top: "7px", right: "8px", minWidth: "16px", height: "16px", padding: "0 4px", boxSizing: "border-box", borderRadius: "999px", display: "grid", placeItems: "center", background: "#c9b58a", color: "#090909", fontSize: "8px", fontWeight: 800 }}>
                                    {badgeCount > 99 ? "99+" : badgeCount}
                                  </span>
                                )}
                                {active && <span style={{ position: "absolute", bottom: "3px", width: "4px", height: "4px", borderRadius: "50%", background: "#e5d2aa", boxShadow: "0 0 8px rgba(201,181,138,.8)" }} />}
                              </button>
                            );
                          })}

                          <button
                            type="button"
                            title="Discovery"
                            aria-label="Discovery"
                            aria-current={screen === "inside" && !selectedProfile ? "page" : undefined}
                            onClick={() => {
                              setSelectedProfile(null);
                              setMessage("");
                              setScreen("inside");
                              window.scrollTo({ top: 0, behavior: "smooth" });
                              window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "smooth" }));
                              refreshDiscoveryFromTab();
                            }}
                            style={{
                              position: "absolute",
                              left: "50%",
                              top: "-23px",
                              transform: "translateX(-50%)",
                              width: "68px",
                              height: "68px",
                              display: "grid",
                              placeItems: "center",
                              borderRadius: "50%",
                              border: "1px solid rgba(201,181,138,.82)",
                              background: screen === "inside" && !selectedProfile ? "linear-gradient(145deg,#e1cca0,#b99c67)" : "linear-gradient(145deg,#29251e,#11100e)",
                              color: screen === "inside" && !selectedProfile ? "#090909" : "#d8c39a",
                              boxShadow: "0 8px 24px rgba(0,0,0,.55), 0 0 0 7px rgba(8,8,8,.92)",
                              cursor: "pointer",
                              transition: "all .22s ease",
                            }}
                          >
                            <svg width="27" height="27" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                              <circle cx="10.5" cy="10.5" r="6.7" stroke="currentColor" strokeWidth="1.8" />
                              <path d="m15.5 15.5 4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                            </svg>
                          </button>
                        </div>
            </>
          )}

        </section>
      )}

      {installGuidePlatform && (
            <div onClick={() => setInstallGuidePlatform(null)} style={{ position: "fixed", inset: 0, zIndex: 5000, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", background: "rgba(0,0,0,.82)", backdropFilter: "blur(8px)" }}>
              <div onClick={(event) => event.stopPropagation()} style={{ width: "100%", maxWidth: "420px", padding: "24px", border: "1px solid rgba(201,181,138,.35)", borderRadius: "22px", background: "#090909", color: "#f4ead7", boxSizing: "border-box" }}>
                <div style={{ color: "#c9b58a", fontSize: "9px", letterSpacing: "2px", marginBottom: "10px" }}>MOON · TELA INICIAL</div>
                <h2 style={{ margin: "0 0 8px", fontSize: "22px", fontWeight: 400 }}>Leve a MOON com você</h2>
                <p style={{ margin: "0 0 18px", color: "#f4ead7", fontSize: "11px", lineHeight: 1.6 }}>Escolha seu celular para ver como adicionar a MOON à tela inicial.</p>
                {installGuidePlatform === "choose" ? (
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                    <button type="button" onClick={() => setInstallGuidePlatform("iphone")} style={{ minHeight: "48px", border: "1px solid #c9b58a", borderRadius: "12px", background: "#15130f", color: "#f4ead7", cursor: "pointer" }}> iPhone</button>
                    <button type="button" onClick={() => setInstallGuidePlatform("android")} style={{ minHeight: "48px", border: "1px solid #c9b58a", borderRadius: "12px", background: "#15130f", color: "#f4ead7", cursor: "pointer" }}>🤖 Android</button>
                  </div>
                ) : installGuidePlatform === "iphone" ? (
                  <ol style={{ paddingLeft: "20px", color: "#c9b58a", fontSize: "11px", lineHeight: 1.9 }}><li>Abra a MOON no Safari.</li><li>Toque em Compartilhar (quadrado com seta para cima).</li><li>Escolha “Adicionar à Tela de Início”.</li><li>Toque em “Adicionar”. O ícone da MOON aparecerá na tela inicial.</li></ol>
                ) : (
                  <ol style={{ paddingLeft: "20px", color: "#c9b58a", fontSize: "11px", lineHeight: 1.9 }}><li>Abra a MOON no Chrome.</li><li>Toque no menu ⋮ no canto superior.</li><li>Escolha “Instalar app” ou “Adicionar à tela inicial”.</li><li>Confirme a instalação.</li></ol>
                )}
                <div style={{ display: discoveryTab === "perto" ? "flex" : "none", gap: "8px", marginTop: "18px" }}>
                  {installGuidePlatform !== "choose" && <button type="button" onClick={() => setInstallGuidePlatform("choose")} style={{ flex: 1, minHeight: "40px", border: "1px solid #292929", borderRadius: "10px", background: "transparent", color: "#f4ead7", cursor: "pointer" }}>VOLTAR</button>}
                  <button type="button" onClick={() => { setInstallGuidePlatform(null); if (pwaInstallAvailable || pwaIosInstallAvailable) handleInstallMoon(); }} style={{ flex: 1, minHeight: "40px", border: "1px solid #c9b58a", borderRadius: "10px", background: "#c9b58a", color: "#080706", cursor: "pointer", fontWeight: 700 }}>ENTENDI</button>
                </div>
              </div>
            </div>
          )}

    </main>
    </>
  );
}

const GOLD = "#c9b58a";
const panel = { background: "#0c0c0c", border: "1px solid rgba(201,181,138,.18)", borderRadius: 16 };
const field = { width: "100%", boxSizing: "border-box", background: "#101010", color: "#f4ead7", border: "1px solid #292929", borderRadius: 10, padding: "12px", fontSize: 13, outline: "none" };
const button = { border: `1px solid ${GOLD}`, background: "rgba(201,181,138,.12)", color: GOLD, borderRadius: 10, padding: "11px 14px", fontSize: 11, fontWeight: 700, letterSpacing: 1, cursor: "pointer" };

const categories = ["Rolê", "Jantar", "Praia", "Viagem", "Esporte", "Cultura", "Games", "Amizade", "Outros"];


function MoonGroups({ currentUserId, onBack, searchTerm = "" }) {
  const [groups, setGroups] = useState([]);
  const [memberships, setMemberships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [selected, setSelected] = useState(null);
  const [members, setMembers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState("");
  const [sending, setSending] = useState(false);
  const [busy, setBusy] = useState(false);

  const [view, setView] = useState("discover");
  const [feedback, setFeedback] = useState("");
  const messagesEndRef = useRef(null);
  const [form, setForm] = useState({ name: "", description: "", cover_url: "", location: "", city: "", date: "", time: "", category: "Rolê", max_participants: "", visibility: "public" });


  const loadGroups = useCallback(async () => {
    if (!currentUserId) { setLoading(false); setFeedback("Faça login para acessar os Grupos."); return; }
    setLoading(true);
    const [groupResult, membershipResult] = await Promise.all([
      supabase.from("moon_groups").select("*").order("created_at", { ascending: false }),
      supabase.from("moon_group_members").select("*").eq("user_id", currentUserId),
    ]);
    if (groupResult.error) setFeedback(groupResult.error.message);
    else setGroups(groupResult.data || []);
    if (membershipResult.error) setFeedback(membershipResult.error.message);
    else setMemberships(membershipResult.data || []);
    setLoading(false);
  }, [currentUserId]);


  useEffect(() => { loadGroups(); }, [loadGroups]);

  const myMembership = (groupId) => memberships.find((m) => m.group_id === groupId);
  const isMember = (groupId) => !!myMembership(groupId);
  const visibleGroups = useMemo(() => groups.filter((g) => {
    const mine = isMember(g.id);
    if (g.visibility !== "public" && !mine && g.creator_id !== currentUserId) return false;
    const term = searchTerm.trim().toLowerCase();
    if (term && !`${g.name || ""} ${g.description || ""} ${g.category || ""} ${g.location || ""} ${g.city || ""}`.toLowerCase().includes(term)) return false;
    return true;
  }), [groups, memberships, searchTerm, currentUserId]);


  async function createGroup(event) {
    event.preventDefault();
    if (!currentUserId) return setFeedback("Você precisa estar conectado para criar um grupo.");
    if (!form.name.trim()) return setFeedback("Dê um nome para o grupo.");
    setCreating(true); setFeedback("");
    const payload = { creator_id: currentUserId, name: form.name.trim(), description: form.description.trim() || null, cover_url: form.cover_url.trim() || null, location: form.location.trim() || null, city: form.city.trim() || null, event_date: form.date || null, event_time: form.time || null, category: form.category, max_participants: form.max_participants ? Number(form.max_participants) : null, visibility: form.visibility, status: "active" };
    const { data, error } = await supabase.from("moon_groups").insert(payload).select().single();
    if (error) { setFeedback(`Não foi possível criar o grupo: ${error.message}`); setCreating(false); return; }
    const { error: memberError } = await supabase.from("moon_group_members").insert({ group_id: data.id, user_id: currentUserId, attendance_confirmed: false, role: "owner" });
    if (memberError) { setFeedback(`Grupo criado, mas não foi possível registrar você como membro: ${memberError.message}`); }
    setForm({ name: "", description: "", cover_url: "", location: "", city: "", date: "", time: "", category: "Rolê", max_participants: "", visibility: "public" });
    setShowCreate(false); setCreating(false); await loadGroups(); setSelected(data); await openGroup(data);
  }

  async function joinGroup(group, confirmAttendance = false) {
    if (!currentUserId) return setFeedback("Faça login para participar.");
    setBusy(true); setFeedback("");
    const { error } = await supabase.from("moon_group_members").insert({ group_id: group.id, user_id: currentUserId, attendance_confirmed: !!confirmAttendance, role: "member", confirmed_at: confirmAttendance ? new Date().toISOString() : null });
    if (error) setFeedback(error.message.includes("duplicate") ? "Você já faz parte deste grupo." : `Não foi possível entrar: ${error.message}`);
    else setFeedback(confirmAttendance ? "Você entrou no grupo e confirmou presença!" : "Você entrou no grupo!");
    setBusy(false); await loadGroups(); if (!error) await openGroup(group);
  }

  async function toggleAttendance(group) {
    const membership = myMembership(group.id);
    if (!membership) return;
    const next = !membership.attendance_confirmed;
    setBusy(true);
    const { error } = await supabase.from("moon_group_members").update({ attendance_confirmed: next, confirmed_at: next ? new Date().toISOString() : null }).eq("id", membership.id).eq("user_id", currentUserId);
    setFeedback(error ? error.message : (next ? "Presença confirmada!" : "Confirmação removida."));
    setBusy(false); await loadGroups(); await openGroup(group);
  }

  async function leaveGroup(group) {
    if (!confirm("Tem certeza que deseja sair deste grupo?")) return;
    setBusy(true);
    const { error } = await supabase.from("moon_group_members").delete().eq("group_id", group.id).eq("user_id", currentUserId);
    setFeedback(error ? error.message : "Você saiu do grupo."); setBusy(false);
    setSelected(null); await loadGroups();
  }

  async function deleteGroup(group) {
    if (group.creator_id !== currentUserId) return;
    if (!confirm("Excluir permanentemente este grupo, participantes e mensagens?")) return;
    setBusy(true);
    const { error } = await supabase.from("moon_groups").delete().eq("id", group.id).eq("creator_id", currentUserId);
    setBusy(false);
    if (error) setFeedback(error.message); else { setSelected(null); setFeedback("Grupo excluído."); }
    await loadGroups();
  }

  async function openGroup(group) {
    setSelected(group); setView("detail"); setMessages([]); setMembers([]); setFeedback("");
    const [membersResult, messagesResult] = await Promise.all([
      supabase.from("moon_group_members").select("*").eq("group_id", group.id).order("joined_at", { ascending: true }),
      supabase.from("moon_group_messages").select("*").eq("group_id", group.id).order("created_at", { ascending: true }).limit(150),
    ]);
    if (membersResult.error) setFeedback(membersResult.error.message);
    else {
      const rows = membersResult.data || [];
      const ids = rows.map((r) => r.user_id).filter(Boolean);
      const { data: profiles } = ids.length ? await supabase.from("profiles").select("*").in("id", ids) : { data: [] };
      const profileMap = Object.fromEntries((profiles || []).map((p) => [p.id, p]));
      setMembers(rows.map((m) => ({ ...m, profile: profileMap[m.user_id] || null })));
    }
    if (messagesResult.error) setFeedback(messagesResult.error.message);
    else setMessages(messagesResult.data || []);
  }


  useEffect(() => {
    if (!selected || view !== "detail" || !isMember(selected.id)) return;
    const channel = supabase.channel(`moon-group-chat-${selected.id}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "moon_group_messages", filter: `group_id=eq.${selected.id}` }, (payload) => {
        setMessages((old) => old.some((m) => m.id === payload.new.id) ? old : [...old, payload.new]);
      }).subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [selected?.id, view, memberships]);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);


  async function sendMessage(event) {
    event?.preventDefault();
    const text = messageText.trim();
    if (!text || !selected || !currentUserId || sending || !isMember(selected.id)) return;
    setSending(true);
    const { error } = await supabase.from("moon_group_messages").insert({ group_id: selected.id, user_id: currentUserId, content: text });
    if (error) setFeedback(error.message); else setMessageText("");
    setSending(false);
    if (!error) {
      const { data } = await supabase.from("moon_group_messages").select("*").eq("group_id", selected.id).order("created_at", { ascending: true }).limit(150);
      if (data) setMessages(data);
    }
  }


  const dateLabel = (g) => {
    if (!g.event_date) return "Data a definir";
    const d = new Date(`${g.event_date}T00:00:00`);
    return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" }) + (g.event_time ? ` · ${g.event_time.slice(0,5)}` : "");
  };
  const countMembers = (groupId) => memberships.filter((m) => m.group_id === groupId).length;
  const countConfirmed = (groupId) => memberships.filter((m) => m.group_id === groupId && m.attendance_confirmed).length;
  const profileName = (profile) => profile?.display_name || profile?.name || "Participante MOON";

  return <section style={{ minHeight: "100vh", background: "transparent", color: "#FFFFFF", padding: "20px 14px 100px", boxSizing: "border-box", fontFamily: "inherit" }}>
    <div style={{ maxWidth: 900, margin: "0 auto" }}>
      <header style={{ padding: "8px 4px 18px", textAlign: "left" }}>
        <button type="button" onClick={onBack} aria-label="Voltar para eventos" style={{ display: "inline-flex", alignItems: "center", gap: 8, margin: "0 0 12px", padding: "7px 0", border: 0, background: "transparent", color: "#FFFFFF", fontSize: 12, fontWeight: 500, letterSpacing: ".3px", cursor: "pointer" }}><span style={{ fontSize: 19, lineHeight: 1 }}>‹</span> Voltar</button>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 14 }}>
          <div style={{ minWidth: 0, flex: 1 }}>
            <p style={{ margin: 0, color: "#FFFFFF", fontSize: 13, lineHeight: 1.6, letterSpacing: .2 }}>Encontre lugares, eventos e pessoas</p>
            <h1 style={{ margin: "8px 0 0", fontWeight: 500, letterSpacing: 2.4, fontSize: "clamp(23px, 5.5vw, 30px)", color: GOLD, textTransform: "uppercase" }}>EXPERIÊNCIAS</h1>
          </div>
          <button aria-label="Criar grupo" title="Criar grupo" onClick={() => { setShowCreate((v) => !v); setFeedback(""); }} style={{ width: 38, height: 38, minWidth: 38, marginTop: -3, borderRadius: "50%", border: `1px solid ${GOLD}`, background: "transparent", color: GOLD, fontSize: 24, fontWeight: 300, display: "grid", placeItems: "center", cursor: "pointer" }}>+</button>
        </div>

      </header>
      {feedback && <div role="status" style={{ color: GOLD, padding: "12px 14px", borderRadius: 10, border: "1px solid rgba(201,181,138,.25)", background: "rgba(201,181,138,.06)", marginBottom: 14, fontSize: 12 }}>{feedback}</div>}

      {!selected && <>
        <div style={{ display: "flex", justifyContent: "flex-start", gap: 8, marginBottom: 16, padding: 3, borderRadius: 999, border: "1px solid rgba(201,181,138,.25)", background: "rgba(0,0,0,.06)", width: "fit-content" }}>
          <button aria-label="Descobrir grupos" title="Descobrir grupos" onClick={() => { setView("discover"); setFeedback(""); }} style={{ width: 44, height: 40, border: "none", borderRadius: 999, background: view === "discover" ? "rgba(201,181,138,.18)" : "transparent", color: view === "discover" ? GOLD : "#FFFFFF", fontSize: 19, cursor: "pointer" }}>⌕</button>
          <button aria-label="Meus grupos" title="Meus grupos" onClick={() => { setView("mine"); setFeedback(""); }} style={{ width: 44, height: 40, border: "none", borderRadius: 999, background: view === "mine" ? "rgba(201,181,138,.18)" : "transparent", color: view === "mine" ? GOLD : "#FFFFFF", fontSize: 18, cursor: "pointer" }}>▤</button>
        </div>
        <div style={{ marginTop: 6, marginBottom: 18, width: "100%", height: 124, borderRadius: 18, overflow: "hidden", position: "relative", background: "linear-gradient(110deg, rgba(10,10,10,.85), rgba(201,181,138,.18)), radial-gradient(circle at 70% 20%, #79654c, #171717 70%)", border: "1px solid rgba(201,181,138,.18)" }}>
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(0,0,0,.55), transparent 80%)" }} />
          <div style={{ position: "absolute", left: 18, bottom: 16, color: GOLD, fontSize: 11, letterSpacing: 2, fontWeight: 600 }}>PLANOS QUE COMEÇAM AQUI</div>
        </div>
        {showCreate && <form onSubmit={createGroup} style={{ ...panel, padding: 16, display: "grid", gap: 10, marginBottom: 18 }}>
          <h2 style={{ margin: "2px 0 8px", fontSize: 17, fontWeight: 500, color: "#FFFFFF" }}>Criar experiência</h2>
          <input style={field} placeholder="Nome do grupo *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={70} required />
          <textarea style={{ ...field, minHeight: 90, resize: "vertical" }} placeholder="Conte um pouco sobre o plano..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} maxLength={500} />
          <input style={field} placeholder="URL da imagem de capa (opcional)" value={form.cover_url} onChange={(e) => setForm({ ...form, cover_url: e.target.value })} />
          <input style={field} placeholder="Local / endereço" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          <input style={field} placeholder="Cidade" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <input type="date" style={field} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            <input type="time" style={field} value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
          </div>
          <select style={field} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{categories.map((c) => <option key={c}>{c}</option>)}</select>
          <input type="number" min="2" style={field} placeholder="Limite de participantes (opcional)" value={form.max_participants} onChange={(e) => setForm({ ...form, max_participants: e.target.value })} />
          <select style={field} value={form.visibility} onChange={(e) => setForm({ ...form, visibility: e.target.value })}><option value="public">Público, todos podem encontrar</option><option value="private">Privado, acesso restrito</option></select>
          <button disabled={creating} type="submit" style={{ ...button, opacity: creating ? .6 : 1 }}>{creating ? "CRIANDO..." : "CRIAR GRUPO"}</button>
          <button type="button" onClick={() => setShowCreate(false)} style={{ ...button, borderColor: "#333", background: "transparent", color: "#FFFFFF" }}>CANCELAR</button>
        </form>}

        {loading ? <div style={{ color: "#FFFFFF", textAlign: "center", padding: 35 }}>Carregando grupos...</div> : (view === "mine" ? visibleGroups.filter((g) => isMember(g.id)) : visibleGroups).length === 0 ? <div style={{ ...panel, textAlign: "center", padding: 28, color: "#FFFFFF", fontSize: 13 }}>{view === "mine" ? "Você ainda não entrou em nenhum grupo." : "Nenhum grupo encontrado. Que tal criar o primeiro?"}</div> : view === "mine" ? <div style={{ display: "grid", gap: 8, marginBottom: 14 }}>
          {visibleGroups.filter((g) => isMember(g.id)).map((g) => <button key={g.id} onClick={() => openGroup(g)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, textAlign: "left", padding: 12, borderRadius: 16, border: "1px solid rgba(201,181,138,.18)", background: "transparent", color: "#FFFFFF", cursor: "pointer" }}>
            {g.cover_url ? <img src={g.cover_url} alt="" style={{ width: 58, height: 58, borderRadius: 14, objectFit: "cover", flexShrink: 0 }} /> : <div style={{ width: 58, height: 58, borderRadius: 14, background: "rgba(201,181,138,.12)", display: "grid", placeItems: "center", color: GOLD, fontSize: 23, flexShrink: 0 }}>☾</div>}
            <div style={{ flex: 1, minWidth: 0 }}><div style={{ color: "#FFFFFF", fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{g.name}</div><div style={{ color: "#FFFFFF", opacity: .88, fontSize: 11, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{g.description || g.location || "Abra o grupo para conversar"}</div><div style={{ color: GOLD, fontSize: 10, marginTop: 5 }}>{countMembers(g.id)} membros · {countConfirmed(g.id)} confirmados</div></div><span style={{ color: GOLD, fontSize: 20 }}>›</span>
          </button>)}
        </div> : <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 270px), 1fr))", gap: 12, marginBottom: 14 }}>
          {visibleGroups.map((g) => <article key={g.id} style={{ ...panel, overflow: "hidden" }}>
            {g.cover_url ? <img src={g.cover_url} alt="Capa do grupo" style={{ width: "100%", height: 150, objectFit: "cover", display: "block" }} /> : <div style={{ height: 130, background: "radial-gradient(circle at 50% 30%, rgba(201,181,138,.15), #0a0a0a 72%)", display: "grid", placeItems: "center", color: GOLD, fontSize: 30 }}>☾</div>}
            <div style={{ padding: 14 }}>
              <div style={{ color: GOLD, fontSize: 9, letterSpacing: 1.5, marginBottom: 6 }}>{g.category || "EXPERIÊNCIA"} · {g.visibility === "private" ? "PRIVADO" : "PÚBLICO"}</div>
              <h3 style={{ margin: "0 0 7px", fontSize: 17, fontWeight: 500, color: "#FFFFFF" }}>{g.name}</h3>
              <p style={{ color: "#FFFFFF", fontSize: 12, lineHeight: 1.55, minHeight: 34, margin: "0 0 10px" }}>{g.description || "Um novo encontro pode começar aqui."}</p>
              <div style={{ color: "#FFFFFF", fontSize: 11, lineHeight: 1.8 }}>⌖ {g.location || g.city || "Local a definir"}<br/>◷ {dateLabel(g)}<br/>♧ {g.max_participants ? `Limite de ${g.max_participants} participantes` : "Participantes e confirmações no grupo"}</div>
              <button onClick={() => openGroup(g)} style={{ ...button, width: "100%", marginTop: 12 }}>VER GRUPO</button>
            </div>
          </article>)}
        </div>}
      </>}

      {selected && <>
        <div style={{ ...panel, overflow: "hidden", marginBottom: 14 }}>
          {selected.cover_url ? <img src={selected.cover_url} alt="Capa do grupo" style={{ width: "100%", maxHeight: 260, objectFit: "cover" }} /> : <div style={{ height: 150, display: "grid", placeItems: "center", background: "radial-gradient(circle, rgba(201,181,138,.18), #080808 70%)", color: GOLD, fontSize: 42 }}>☾</div>}
          <div style={{ padding: 16 }}>
            <div style={{ color: GOLD, letterSpacing: 1.5, fontSize: 10 }}>{selected.category} · {selected.visibility === "private" ? "PRIVADO" : "PÚBLICO"}</div>
            <h2 style={{ fontSize: 23, fontWeight: 500, margin: "7px 0" }}>{selected.name}</h2>
            <p style={{ color: "#999", fontSize: 13, lineHeight: 1.65 }}>{selected.description}</p>
            <div style={{ color: "#f4ead7", fontSize: 12, lineHeight: 2 }}>⌖ {selected.location || selected.city || "Local a definir"}<br/>◷ {dateLabel(selected)}<br/>♧ {members.length} membros · {members.filter((m) => m.attendance_confirmed).length} confirmados</div>
            {!isMember(selected.id) ? <div style={{ display: "grid", gap: 8, marginTop: 14 }}><button disabled={busy} onClick={() => joinGroup(selected, false)} style={button}>ENTRAR NO GRUPO</button><button disabled={busy} onClick={() => joinGroup(selected, true)} style={{ ...button, background: "#c9b58a", color: "#090909" }}>ENTRAR E CONFIRMAR PRESENÇA</button></div> : <div style={{ display: "grid", gap: 8, marginTop: 14 }}><button disabled={busy} onClick={() => toggleAttendance(selected)} style={{ ...button, background: myMembership(selected.id)?.attendance_confirmed ? "rgba(201,181,138,.06)" : "#c9b58a", color: myMembership(selected.id)?.attendance_confirmed ? GOLD : "#090909" }}>{myMembership(selected.id)?.attendance_confirmed ? "✓ PRESENÇA CONFIRMADA · CANCELAR" : "CONFIRMAR PRESENÇA"}</button><button disabled={busy} onClick={() => leaveGroup(selected)} style={{ ...button, color: "#9a706f", borderColor: "#493131", background: "transparent" }}>SAIR DO GRUPO</button>{selected.creator_id === currentUserId ? <button disabled={busy} onClick={() => deleteGroup(selected)} style={{ ...button, color: "#a86e6e", borderColor: "#492b2b", background: "transparent" }}>EXCLUIR GRUPO</button> : null}</div>}
          </div>
        </div>
        <section style={{ ...panel, padding: 14, marginBottom: 14 }}>
          <h3 style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 500 }}>Participantes <span style={{ color: GOLD }}>{members.length}</span></h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 8 }}>
            {members.map((m) => <div key={m.id} style={{ border: "1px solid #202020", borderRadius: 10, padding: 10, display: "flex", alignItems: "center", gap: 8 }}>
              {m.profile?.photo_url || m.profile?.avatar_url || m.profile?.profile_photo ? <img src={m.profile.photo_url || m.profile.avatar_url || m.profile.profile_photo} alt="" style={{ width: 32, height: 32, borderRadius: "50%", objectFit: "cover" }} /> : <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#222", display: "grid", placeItems: "center", color: GOLD }}>{profileName(m.profile).slice(0, 1).toUpperCase()}</div>}
              <div style={{ minWidth: 0 }}><div style={{ fontSize: 11, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{profileName(m.profile)}</div><div style={{ fontSize: 9, color: m.attendance_confirmed ? GOLD : "#777", marginTop: 3 }}>{m.role === "owner" ? "CRIADOR" : m.attendance_confirmed ? "PRESENÇA CONFIRMADA" : "MEMBRO"}</div></div>
            </div>)}
          </div>
        </section>
        {isMember(selected.id) && <section style={{ ...panel, padding: 14 }}>
          <h3 style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 500 }}>Chat do grupo</h3>
          <div style={{ background: "#070707", border: "1px solid #202020", borderRadius: 12, minHeight: 240, maxHeight: 430, overflowY: "auto", padding: 10 }}>
            {messages.length === 0 && <div style={{ color: "#f4ead7", fontSize: 12, textAlign: "center", padding: 35 }}>Comece a conversa do grupo ✨</div>}
            {messages.map((m) => <div key={m.id} style={{ display: "flex", justifyContent: m.user_id === currentUserId ? "flex-end" : "flex-start", marginBottom: 8 }}><div style={{ maxWidth: "85%", background: m.user_id === currentUserId ? "rgba(201,181,138,.14)" : "#151515", border: `1px solid ${m.user_id === currentUserId ? "rgba(201,181,138,.25)" : "#222"}`, borderRadius: 12, padding: "9px 11px" }}><div style={{ fontSize: 12, lineHeight: 1.5, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{m.content}</div><div style={{ textAlign: "right", color: "#f4ead7", fontSize: 9, marginTop: 5 }}>{new Date(m.created_at).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</div></div></div>)}
            <div ref={messagesEndRef} />
          </div>
          <form onSubmit={sendMessage} style={{ display: "flex", gap: 8, marginTop: 10 }}><input style={{ ...field, flex: 1 }} value={messageText} onChange={(e) => setMessageText(e.target.value)} placeholder="Mensagem para o grupo..." maxLength={2000} /><button disabled={sending || !messageText.trim()} style={{ ...button, padding: "0 16px", opacity: sending || !messageText.trim() ? .5 : 1 }}>{sending ? "..." : "ENVIAR"}</button></form>
        </section>}
      </>}
    </div>
  </section>;
}


export default App;


/* BACKUP DO JSX ANTERIOR DA VISUALIZAÇÃO DE PERFIL, PRESERVADO PARA REFERÊNCIA:
              {(() => {
                const primaryPhoto = photos.find((photo) => photo.is_primary) || photos[0];
                return (
                  <div
                    style={{
                      width: "100%",
                      maxWidth: "430px",
                      margin: "0 auto",
                      border: "1px solid #242424",
                      background: "#0b0b0b",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: "100%",
                        aspectRatio: "4 / 5",
                        background: "#101010",
                        overflow: "hidden",
                      }}
                    >
                      {primaryPhoto?.publicUrl ? (
                        <img
                          src={primaryPhoto.publicUrl}
                          alt={profileDisplayName || "Meu perfil"}
                          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                        />
                      ) : (
                        <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "#3b3832", letterSpacing: "3px" }}>
                          MOON
                        </div>
                      )}
                    </div>

                    <div style={{ padding: "22px" }}>
                      <div style={{ color: "#f4ead7", fontSize: "24px", letterSpacing: "1px" }}>
                        {profileDisplayName || "Seu nome"}{profileBirthDate ? `, ${calculateAge(profileBirthDate)}` : ""}
                      </div>

                      {profileForm.bio && (
                        <p style={{ color: "#f4ead7", fontSize: "13px", lineHeight: "1.7", margin: "20px 0 0" }}>
                          {profileForm.bio}
                        </p>
                      )}

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginTop: "22px" }}>
                        <button type="button" onClick={() => openFollowList({ id: currentUserId, name: profileDisplayName || "Seu perfil" }, "followers")} style={{ minHeight: "62px", border: "1px solid #29251f", borderRadius: "8px", background: "#090909", color: "#f4ead7", cursor: "pointer" }}>
                          <strong style={{ display: "block", color: "#c9b58a", fontSize: "19px", fontWeight: 500 }}>{followCounts[currentUserId]?.followers ?? "·"}</strong>
                          <span style={{ display: "block", marginTop: "4px", color: "#f4ead7", fontSize: "9px", letterSpacing: "1.3px" }}>SEGUIDORES</span>
                        </button>
                        <button type="button" onClick={() => openFollowList({ id: currentUserId, name: profileDisplayName || "Seu perfil" }, "following")} style={{ minHeight: "62px", border: "1px solid #29251f", borderRadius: "8px", background: "#090909", color: "#f4ead7", cursor: "pointer" }}>
                          <strong style={{ display: "block", color: "#c9b58a", fontSize: "19px", fontWeight: 500 }}>{followCounts[currentUserId]?.following ?? "·"}</strong>
                          <span style={{ display: "block", marginTop: "4px", color: "#f4ead7", fontSize: "9px", letterSpacing: "1.3px" }}>SEGUINDO</span>
                        </button>
                      </div>

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1px", marginTop: "22px", background: "#242424", border: "1px solid #242424" }}>
                        {profileForm.gender && <div style={{ background: "#0b0b0b", padding: "14px" }}><span style={{ display: "block", color: "#c9b58a", fontSize: "9px", letterSpacing: "1.5px", marginBottom: "5px" }}>IDENTIDADE</span><span style={{ color: "#e9dfcd", fontSize: "12px" }}>{profileForm.gender}</span></div>}
                        {profileForm.sexuality && <div style={{ background: "#0b0b0b", padding: "14px" }}><span style={{ display: "block", color: "#c9b58a", fontSize: "9px", letterSpacing: "1.5px", marginBottom: "5px" }}>SEXUALIDADE</span><span style={{ color: "#e9dfcd", fontSize: "12px" }}>{profileForm.sexuality}</span></div>}
                        {profileForm.position && <div style={{ background: "#0b0b0b", padding: "14px" }}><span style={{ display: "block", color: "#c9b58a", fontSize: "9px", letterSpacing: "1.5px", marginBottom: "5px" }}>POSIÇÃO</span><span style={{ color: "#e9dfcd", fontSize: "12px" }}>{profileForm.position}</span></div>}
                        {profileForm.availability && <div style={{ background: "#0b0b0b", padding: "14px" }}><span style={{ display: "block", color: "#c9b58a", fontSize: "9px", letterSpacing: "1.5px", marginBottom: "5px" }}>DISPONIBILIDADE</span><span style={{ color: "#e9dfcd", fontSize: "12px" }}>{profileForm.availability}</span></div>}
                        {profileForm.profession && <div style={{ background: "#0b0b0b", padding: "14px" }}><span style={{ display: "block", color: "#c9b58a", fontSize: "9px", letterSpacing: "1.5px", marginBottom: "5px" }}>PROFISSÃO</span><span style={{ color: "#e9dfcd", fontSize: "12px" }}>{profileForm.profession}</span></div>}
                        {profileForm.education && <div style={{ background: "#0b0b0b", padding: "14px" }}><span style={{ display: "block", color: "#c9b58a", fontSize: "9px", letterSpacing: "1.5px", marginBottom: "5px" }}>EDUCAÇÃO / ESTUDOS</span><span style={{ color: "#e9dfcd", fontSize: "12px" }}>{profileForm.education}</span></div>}
                      </div>


                      <button
                        type="button"
                        onClick={() => { setScreen("inside"); setMessage(""); }}
                        style={{
                          marginTop: "22px",
                          width: "100%",
                          height: "48px",
                          background: "#15130f",
                          border: "1px solid #c9b58a",
                          borderRadius: "10px",
                          color: "#f4ead7",
                          fontSize: "10px",
                          letterSpacing: "2px",
                          fontWeight: "600",
                          cursor: "pointer",
                        }}
                      >
                        IR PARA DISCOVERY
                      </button>

                      <button
                        type="button"
                        onClick={() => { setProfileOnboarding(false); setProfileEditMode(true); setMessage(""); }}
                        style={{
                          marginTop: "10px",
                          width: "100%",
                          height: "48px",
                          background: "rgba(201, 181, 138, 0.04)",
                          border: "1px solid #c9b58a",
                          borderRadius: "10px",
                          color: "#c9b58a",
                          fontSize: "10px",
                          letterSpacing: "2px",
                          fontWeight: "500",
                          cursor: "pointer",
                        }}
                      >
                        EDITAR PERFIL
                      </button>

                      <button
                        type="button"
                        onClick={() => { setScreen("myBoosts"); setMessage(""); }}
                        style={{
                          marginTop: "10px",
                          width: "100%",
                          height: "48px",
                          background: "rgba(201, 181, 138, 0.02)",
                          border: "1px solid #292929",
                          borderRadius: "10px",
                          color: "#c9b58a",
                          fontSize: "10px",
                          letterSpacing: "2px",
                          fontWeight: "500",
                          cursor: "pointer",
                        }}
                      >
                        MEUS BOOSTS
                      </button>

                      <button
                        type="button"
                        onClick={startBoostCheckout}
                        disabled={boostPurchaseLoading}
                        style={{
                          marginTop: "10px",
                          width: "100%",
                          height: "48px",
                          background: "rgba(201, 181, 138, 0.08)",
                          border: "1px solid #c9b58a",
                          borderRadius: "10px",
                          color: "#c9b58a",
                          fontSize: "10px",
                          letterSpacing: "1.7px",
                          fontWeight: "600",
                          cursor: boostPurchaseLoading ? "default" : "pointer",
                          opacity: boostPurchaseLoading ? .55 : 1,
                        }}
                      >
                        {boostPurchaseLoading ? "ABRINDO PAGAMENTO..." : "BOOST • 3 HORAS • R$ 10,00"}
                      </button>

                      <button
                        type="button"
                        onClick={() => { setLikesTab("quemviu"); setScreen("likes"); setMessage(""); }}
                        style={{
                          marginTop: "10px",
                          width: "100%",
                          minHeight: "48px",
                          padding: "10px 14px",
                          background: "rgba(201, 181, 138, 0.02)",
                          border: "1px solid #292929",
                          borderRadius: "10px",
                          color: "#c9b58a",
                          fontSize: "10px",
                          letterSpacing: "1.7px",
                          fontWeight: "600",
                          cursor: "pointer",
                        }}
                      >
                        👁 VIU VOCÊ • R$ 10,00
                      </button>

                      <button
                        type="button"
                        onClick={() => { setScreen("settings"); setMessage(""); }}
                        style={{
                          marginTop: "10px",
                          width: "100%",
                          height: "48px",
                          background: "transparent",
                          border: "1px solid #292929",
                          borderRadius: "10px",
                          color: "#c9b58a",
                          fontSize: "10px",
                          letterSpacing: "2px",
                          fontWeight: "500",
                          cursor: "pointer",
                        }}
                      >
                        CONFIGURAÇÕES
                      </button>

                    </div>
                  </div>
                );
              })()}
*/
