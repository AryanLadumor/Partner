import { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { removeUserFromFeed } from "../../store/feedSlice";
import apiCall from "../../utils/axiosInstance";

function setSwipeOffset(card, offset) {
  card.style.setProperty("--swipe-offset", `${offset}px`);
  card.style.setProperty("--swipe-angle", `${offset / 14}deg`);
}

const UserCard = ({ user }) => {
  const { _id, firstName, lastName, age, gender, photoURL, about, skills } =
    user;
  const dispatch = useDispatch();

  const cardRef = useRef(null);
  const gesture = useRef(null);
  const actionInProgress = useRef(false);
  const [loadingAction, setLoadingAction] = useState(null);
  const [actionError, setActionError] = useState(null);

  const handleAction = async (status) => {
    if (actionInProgress.current) return;

    actionInProgress.current = true;
    setActionError(null);
    setLoadingAction(status);

    try {
      await apiCall.post(`/request/send/${status}/${_id}`);
    } catch (error) {
      console.error("Error sending request:", error);
      if (cardRef.current) setSwipeOffset(cardRef.current, 0);
      actionInProgress.current = false;
      setLoadingAction(null);
      setActionError("Couldn't save your choice. Please try again.");
      return;
    }

    const card = cardRef.current;
    if (card && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const direction = status === "ignored" ? -1 : 1;
      const travel = (document.documentElement.clientWidth + card.offsetWidth) / 2 + 24;
      const { transform, opacity } = getComputedStyle(card);
      const exit = card.animate(
        [
          { transform, opacity },
          { opacity, offset: 0.3 },
          { transform: `translate3d(${direction * travel}px, -12px, 0) rotate(${direction * 14}deg)`, opacity: 0 },
        ],
        { duration: 520, easing: "cubic-bezier(0.38, 0.15, 0.35, 1)", fill: "forwards" },
      );
      // An interrupted animation must not undo a choice already saved by the server.
      await exit.finished.catch(() => {});
    }

    dispatch(removeUserFromFeed(_id));
  };

  const startSwipe = (event) => {
    if (!event.isPrimary || event.button !== 0 || actionInProgress.current
        || gesture.current || event.target.closest("button")) return;

    const card = event.currentTarget;
    gesture.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      width: card.offsetWidth,
      axis: null,
    };
    card.setPointerCapture(event.pointerId);
  };

  const moveSwipe = (event) => {
    const drag = gesture.current;
    if (drag?.id !== event.pointerId) return;

    const offsetX = event.clientX - drag.startX;
    const offsetY = event.clientY - drag.startY;
    if (!drag.axis && Math.max(Math.abs(offsetX), Math.abs(offsetY)) >= 8) {
      drag.axis = Math.abs(offsetX) > Math.abs(offsetY) ? "x" : "y";
    }
    if (drag.axis !== "x") return;

    const card = event.currentTarget;
    const limit = drag.width * 0.42;
    card.dataset.dragging = "";
    setSwipeOffset(card, Math.max(-limit, Math.min(offsetX, limit)));
  };

  const finishSwipe = (event) => {
    const drag = gesture.current;
    if (drag?.id !== event.pointerId) return;

    gesture.current = null;
    const card = event.currentTarget;
    delete card.dataset.dragging;

    const offsetX = event.clientX - drag.startX;
    const threshold = Math.max(72, drag.width * 0.25);
    if (event.type === "pointerup" && drag.axis === "x" && Math.abs(offsetX) >= threshold) {
      handleAction(offsetX < 0 ? "ignored" : "interested");
    } else {
      setSwipeOffset(card, 0);
    }
  };

  // Modern gender emblem assignment
  const getGenderEmblem = (g) => {
    switch (g?.toLowerCase()) {
      case "male":
        return { icon: "♂", style: "badge-primary" };
      case "female":
        return { icon: "♀", style: "badge-secondary" };
      default:
        return { icon: "⚧", style: "badge-ghost" };
    }
  };

  const emblem = getGenderEmblem(gender);

  return (
    <div className="partner-swipe-stage w-full flex justify-center px-2 py-4 overflow-x-clip">
      <div
        ref={cardRef}
        className="card partner-panel partner-profile-card partner-swipe-card w-full"
        aria-busy={!!loadingAction}
        onPointerDown={startSwipe}
        onPointerMove={moveSwipe}
        onPointerUp={finishSwipe}
        onPointerCancel={finishSwipe}
        onLostPointerCapture={finishSwipe}
      >
        {/* Profile Image Section */}
        <div className="partner-profile-photo relative w-full bg-base-300 shrink-0">
          <img
            src={photoURL || "https://example.com/default-avatar.png"}
            alt={`Developer profile avatar of ${firstName}`}
            className="w-full h-full object-cover select-none pointer-events-none"
            loading="eager"
            width="384"
            height="270"
          />

          {/* Subtle gradient scrim over picture for visual depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-base-200 via-transparent to-transparent opacity-35" />

          {/* Core Descriptive Badges */}
          <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
            <span
              className={`badge ${emblem.style} font-bold tracking-wide shadow-md px-2.5 py-1 text-xs gap-1`}
            >
              <span aria-hidden="true">{emblem.icon}</span> {gender || "Developer"}
            </span>
            <span className="badge bg-neutral text-neutral-content font-black tracking-wide shadow-md px-3 py-1 text-xs">
              {age || "—"} YRS
            </span>
          </div>

          {/* Swiping Status Stamps */}
          {loadingAction === "ignored" && (
            <div className="partner-swipe-label" aria-hidden="true">
              <span className="badge bg-base-200 text-base-content border-base-300 font-bold px-4 py-3">
                Pass
              </span>
            </div>
          )}
          {loadingAction === "interested" && (
            <div className="partner-swipe-label" aria-hidden="true">
              <span className="badge badge-primary font-bold px-4 py-3">
                Connect
              </span>
            </div>
          )}
        </div>

        {/* Profile Details Section */}
        <div className="card-body flex min-h-64 flex-col justify-between gap-4 min-w-0">
          <div className="min-w-0">
            {/* Identity Title Heading */}
            <h3 className="text-2xl font-extrabold tracking-tight text-base-content flex flex-wrap items-baseline gap-x-1.5 min-w-0">
              <span className="truncate">{firstName}</span>
              {lastName && (
                <span className="truncate">
                  {lastName}
                </span>
              )}
            </h3>

            {/* Profile Bio Description */}
            <p className="text-base text-base-content/80 mt-2 line-clamp-3 leading-relaxed min-h-[4.5rem] break-words">
              {about || "No biography provided yet."}
            </p>
          </div>

          {/* Technical Skills Array */}
          <div className="mt-2 min-w-0">
            <div className="flex flex-wrap gap-1.5">
              {skills && skills.length > 0 ? (
                skills.slice(0, 4).map((skill, index) => (
                  <span
                    key={index}
                    className="badge partner-skill truncate"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <span className="text-sm text-base-content/65">
                  No skills cataloged
                </span>
              )}
            </div>
          </div>

          {/* Direct Interactive Control Actions Layout */}
          <div className="flex items-center gap-3 mt-1 pt-4 border-t border-base-300">
            {/* Skip Option button */}
            <button
              onClick={() => handleAction("ignored")}
              disabled={!!loadingAction}
              className="btn partner-quiet-button flex-1 h-12 font-bold group active:scale-98"
              aria-label={`Pass on ${firstName}`}
            >
              {loadingAction === "ignored" ? (
                <span className="loading loading-spinner loading-sm" aria-hidden="true"></span>
              ) : (
                <span className="flex items-center justify-center gap-1.5">
                  <span className="text-lg transition-transform duration-200 group-hover:scale-110" aria-hidden="true">
                    ✕
                  </span>{" "}
                  Pass
                </span>
              )}
            </button>

            {/* Connect Option button */}
            <button
              onClick={() => handleAction("interested")}
              disabled={!!loadingAction}
              className="btn btn-primary flex-1 h-12 font-bold group active:scale-98"
              aria-label={`Connect with ${firstName}`}
            >
              {loadingAction === "interested" ? (
                <span className="loading loading-spinner loading-sm" aria-hidden="true"></span>
              ) : (
                <span className="flex items-center justify-center gap-1.5 text-primary-content">
                  Connect{" "}
                  <span className="text-base transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">
                    ✦
                  </span>
                </span>
              )}
            </button>
          </div>
          {actionError && (
            <p className="text-sm text-error" role="alert">{actionError}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserCard;
