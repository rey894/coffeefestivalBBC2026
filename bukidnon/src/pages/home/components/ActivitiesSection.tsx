import { useState } from "react";
import {
  schedule,
  typeConfig,
  type DaySchedule,
  type Activity,
} from "@/data/activities";
import elementFooter from "@/assets/element-footer.png";

function ActivityCard({ activity }: { activity: Activity }) {
  const cfg = typeConfig[activity.type];
  const isRegistered = activity.slots !== undefined;

  return (
    <div className="flex gap-4 p-5 bg-white rounded-2xl border border-sage-100 hover:border-sage-300 transition-all duration-300 hover:-translate-y-0.5 group">
      {/* Time column */}
      <div className="flex-shrink-0 w-20 text-right">
        <span className="text-xs font-bold text-brown-400 tracking-wide leading-tight block pt-0.5">
          {activity.time}
        </span>
      </div>

      {/* Divider dot */}
      <div className="flex flex-col items-center flex-shrink-0">
        <div
          className={`w-2.5 h-2.5 rounded-full mt-1 ${cfg.bg.replace("bg-", "bg-").replace("-100", "-400")} ring-2 ring-white`}
        ></div>
        <div className="w-px flex-1 bg-sage-100 mt-1"></div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 pb-1">
        {/* Badge */}
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <span
            className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full ${cfg.bg} ${cfg.text}`}
          >
            <i className={`${cfg.icon} text-xs`}></i>
            {cfg.label}
          </span>
          {isRegistered && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
              <i className="ri-user-line text-xs"></i>
              {activity.slots} slots · ₱{activity.regFee?.toLocaleString()}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-sm font-bold text-forest-700 leading-snug mb-1 font-display group-hover:text-forest-900 transition-colors">
          {activity.title}
        </h3>

        {/* Speaker */}
        {activity.speaker && (
          <p className="text-xs text-brown-500 leading-relaxed">
            <span className="font-semibold text-brown-600">
              {activity.speaker}
            </span>
            {activity.affiliation && (
              <span className="text-brown-400"> · {activity.affiliation}</span>
            )}
          </p>
        )}

        {/* Note */}
        {activity.note && !activity.speaker && (
          <p className="text-xs text-brown-400 italic">{activity.note}</p>
        )}
      </div>
    </div>
  );
}

function DayPanel({ day }: { day: DaySchedule }) {
  return (
    <div className="flex flex-col gap-3">
      {day.theme && (
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-px bg-orange-300"></div>
          <span className="text-orange-500 text-xs font-bold tracking-widest uppercase">
            {day.theme}
          </span>
          <div className="w-8 h-px bg-orange-300"></div>
        </div>
      )}
      {day.activities.map((act, i) => (
        <ActivityCard key={`${act.time}-${act.title}-${i}`} activity={act} />
      ))}
    </div>
  );
}

export default function ActivitiesSection() {
  const [activeDay, setActiveDay] = useState("Day 1");
  const currentDay = schedule.find((d) => d.day === activeDay)!;

  return (
    <section
      id="activities"
      className="relative overflow-hidden bg-white py-24"
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-10 h-px bg-orange-500"></div>
            <span className="text-orange-500 text-sm font-bold tracking-widest uppercase">
              Festival Program
            </span>
            <div className="w-10 h-px bg-orange-500"></div>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-forest-700 mb-4 font-display">
            Calendar of Activities
          </h2>
          <p className="text-brown-500 max-w-2xl mx-auto text-base">
            Three days packed with talks, competitions, workshops, and the best
            coffee experiences in the Philippines.
          </p>
        </div>

        {/* Day Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-sage-50 rounded-full p-1 border border-sage-200">
            {schedule.map((d) => (
              <button
                key={d.day}
                onClick={() => setActiveDay(d.day)}
                className={`px-3 py-2 sm:px-6 sm:py-3 rounded-full text-sm font-bold transition-all duration-300 whitespace-nowrap cursor-pointer flex flex-col items-center leading-tight ${
                  activeDay === d.day
                    ? "bg-forest-600 text-white"
                    : "text-forest-600 hover:text-forest-800"
                }`}
              >
                <span>{d.day}</span>
                <span
                  className={`text-xs font-normal mt-0.5 ${activeDay === d.day ? "text-sage-200" : "text-brown-400"}`}
                >
                  {d.date}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Day label */}
        <div className="flex items-center gap-3 mb-8 justify-center">
          <div className={`w-3 h-3 rounded-full ${currentDay.dotColor}`}></div>
          <span className="text-forest-700 font-bold text-lg font-display">
            {currentDay.day} — {currentDay.date}, {currentDay.label}
          </span>
        </div>

        {/* Schedule */}
        <div className="max-w-3xl mx-auto">
          <DayPanel day={currentDay} />
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <a
            href="https://coffee.bukidnon.biz/register"
            className="inline-flex items-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold transition-all duration-300 hover:scale-105 whitespace-nowrap cursor-pointer"
          >
            <i className="ri-calendar-check-line"></i>
            <span>REGISTER FOR THE FESTIVAL</span>
          </a>
        </div>
      </div>

      <img
        src={elementFooter}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[350px] left-0 h-auto w-full"
      />
    </section>
  );
}
