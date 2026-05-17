import { useState, useRef, useEffect } from "react";
import styles from "./HomeHospital.module.css";
import { DateRange } from "react-date-range";
import videoSrc from '../../assets/vid.MOV';
import HospitaImage from "../../assets/بنها الجامعيه 1.png";
import bgHomeHospital from "../../assets/bgHomeHospital.png";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const BASE_URL = "https://medical-nest-back-end.vercel.app";

function formatDate(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getToken() {
  return localStorage.getItem("token") || "";
}

export default function HomeHospital() {
  const [show, setShow] = useState(false);

  const [date, setDate] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);

  const [homeData, setHomeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showEditModal, setShowEditModal] = useState(false);
  const [editValues, setEditValues] = useState({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);

  const pickerRef = useRef();

  useEffect(() => {
    function handleClickOutside(e) {
      if (pickerRef.current && !pickerRef.current.contains(e.target)) {
        setShow(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const selectedDate = formatDate(date[0].startDate);
    fetchHomeData(selectedDate);
  }, [date]);

  async function fetchHomeData(selectedDate) {
    setLoading(true);
    setError(null);
    try {
      const token = getToken();
      const url = `${BASE_URL}/hospital-account/home?date=${selectedDate}`;
      const res = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });

      if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
      const json = await res.json();
      setHomeData(json?.data?.home ?? null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function openEditModal() {
    const allItems = [
      ...(homeData?.places?.childcare?.items ?? []),
      ...(homeData?.places?.healthcare?.items ?? []),
    ];
    const initial = {};
    allItems.forEach((item) => {
      initial[item.key] = item.capacity;
    });
    setEditValues(initial);
    setSaveError(null);
    setShowEditModal(true);
  }

async function handleSave() {
  setSaving(true);
  setSaveError(null);
  try {
    const token = getToken();
    const allItems = [
      ...(homeData?.places?.childcare?.items ?? []),
      ...(homeData?.places?.healthcare?.items ?? []),
    ];

    // ✅ correct key: "services", correct shape matches API
    const services = allItems.flatMap((item) =>
      (item.services ?? []).map((svc) => ({
        serviceId: svc._id,
        capacity: Number(editValues[item.key] ?? item.capacity),
      }))
    );

    const res = await fetch(`${BASE_URL}/hospital-account/home/places`, { 
      method: "PATCH",                                                      
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ services }),                                   
    });

    if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
    setShowEditModal(false);
    fetchHomeData(formatDate(date[0].startDate));
  } catch (err) {
    setSaveError(err.message);
  } finally {
    setSaving(false);
  }
}

  // ── Derived data ──────────────────────────────────────────────────────
  const summaryCards = homeData?.summaryCards ?? [];

  const childcarePlace  = homeData?.places?.childcare  ?? {};
  const healthcarePlace = homeData?.places?.healthcare ?? {};
  const childcareItems  = childcarePlace.items  ?? [];
  const healthcareItems = healthcarePlace.items ?? [];

  return (
    <>
      <div>
        {/* ── Part 1: Hero with video background ── */}
        <div className="vh-100 d-flex flex-column align-items-center justify-content-center position-relative overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              zIndex: 0,
            }}
          >
            <source src={videoSrc} type="video/mp4" />
          </video>

          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(0, 0, 0, 0.7)",
              zIndex: 1,
            }}
          />

          <div
            className="part1-home-hospital d-flex flex-column align-items-center justify-content-center gap-5 w-100 p-5 mt-5"
            style={{ zIndex: 2, position: "relative" }}
          >
            {/* Hospital name */}
            <div className="d-flex justify-content-center align-items-center gap-4 mt-5 pt-4">
              <h1 className="text-white">
                {loading ? "..." : homeData?.hospital?.name ?? "مستشفي بنها الجامعي"}
              </h1>
              <img src={HospitaImage} alt="Hospital" className="img-fluid" />
            </div>

            {/* Summary card */}
            <div
              className="bg-white p-5 rounded-5 shadow-sm d-flex justify-content-center align-items-center flex-column position-relative"
              style={{ width: "67%" }}
            >
              <div className="d-flex justify-content-between align-items-center gap-5 mb-4 w-100">
                <h3>نبذة عامة للحجوزات</h3>

                {/* Date picker */}
                <div ref={pickerRef} style={{ position: "relative" }}>
                  <input
                    readOnly
                    onClick={() => setShow(!show)}
                    value={`${date[0].startDate.toLocaleDateString()} - ${date[0].endDate.toLocaleDateString()}`}
                    className="form-control"
                    style={{ cursor: "pointer", width: "250px" }}
                  />
                  {show && (
                    <div style={{ position: "absolute", top: "45px", zIndex: 1000 }}>
                      <DateRange
                        editableDateInputs={true}
                        onChange={(item) => setDate([item.selection])}
                        moveRangeOnFirstSelection={false}
                        ranges={date}
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Error state */}
              {error && (
                <div className="alert alert-danger w-100 text-center" role="alert">
                  حدث خطأ أثناء تحميل البيانات: {error}
                </div>
              )}

              {/* Cards row - dynamic from summaryCards */}
              <div className="d-flex gap-4 w-100 justify-content-center align-items-stretch">
                {summaryCards.map((card) => {
                  const isTotal = card.key === "total-bookings";
                  return (
                    <div
                      key={card.key}
                      className={`p-3 rounded-4 d-flex flex-column align-items-center justify-content-center text-center ${
                        isTotal ? "bg-primary-Blue" : "bg-secondary-Green"
                      }`}
                      style={{ flex: 1, minHeight: "210px" }}
                    >
                      <h3 className="text-white fs-5 mb-1">{card.title}</h3>
                      <h2
                        className={`fw-bold fs-1 mb-1 ${
                          isTotal ? "Dark-Blue" : "Dark-Green"
                        }`}
                      >
                        {loading ? "..." : card.value}
                      </h2>
                      <p className="text-white small mb-2 opacity-75">
                        {card.subtitle}
                      </p>

                      {card.items.length > 0 && (
                        <div className="bg-Dark-Green-half rounded-4 w-100 p-2 d-flex flex-column gap-2">
                          {card.items.map((item) => (
                            <div
                              key={item.key}
                              className="d-flex justify-content-around align-items-center"
                            >
                              <h6 className="m-0">
                                {item.icon} {item.label}
                              </h6>
                              <h6 className="fw-bold fs-5 m-0">
                                {loading ? "..." : item.value}
                              </h6>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ── Part 2: Available places ── */}
        <div className="part2-home-hospital min-vh-100 p-5 d-flex flex-column align-items-center justify-content-center">
          <div
            className="rounded-5 bg-white w-100 border-Green p-5 d-flex flex-column align-items-center justify-content-center"
            style={{
              backgroundImage: `url(${bgHomeHospital})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <h4
              className="Gray-50"
              style={{ cursor: "pointer" }}
              onClick={openEditModal}
            >
              <i className="fa-solid fa-pen fs-5"></i> تعديل البيانات
            </h4>
            <h1 className="secondary-Green">الاماكن المتاحة</h1>

            <div className="d-flex justify-content-center gap-5 mt-5 w-100">

              {/* Childcare column */}
              <div className="d-flex flex-column gap-3" style={{ width: "38%" }}>
                <div
                  className="border border-2 rounded-4 px-5 py-3"
                  style={{ minHeight: "300px" }}
                >
                  <h3 className="mb-3">
                    {childcarePlace.title ?? "حضانات الأطفال"}
                  </h3>
                  <div className="d-flex flex-column gap-3">
                    {childcareItems.length > 0 ? (
                      childcareItems.map((item) => (
                        <div
                          key={item.key}
                          className="d-flex justify-content-between align-items-center border border-1 rounded-4 py-2 px-3"
                        >
                          <h5>{item.icon} {item.title}</h5>
                          <p className="m-0 fs-4 fw-bold secondary-Green">
                            {loading ? "..." : item.capacity}
                          </p>
                        </div>
                      ))
                    ) : (
                      <>
                        <div className="d-flex justify-content-between align-items-center border border-1 rounded-4 py-2 px-3">
                          <h5>🍼 حضانات أطفال</h5>
                          <p className="m-0 fs-4 fw-bold secondary-Green">0</p>
                        </div>
                        <div className="d-flex justify-content-between align-items-center border border-1 rounded-4 py-2 px-3">
                          <h5>👶 العناية لحديثي الولادة (NICU)</h5>
                          <p className="m-0 fs-4 fw-bold secondary-Green">0</p>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div
                  className="bg-body-tertiary py-4 px-3 text-center border border-2 rounded-4 mx-auto mt-3 d-flex flex-column justify-content-center align-items-center gap-2"
                  style={{ minHeight: "160px", width: "52%" }}
                >
                  <h5 className="fw-bold">عدد الاسره الكلي للحضانات</h5>
                  <div className="bg-white px-3 py-1 border border-2 rounded-4 d-flex align-items-center justify-content-center mt-1 w-100">
                    <p className="primary-Blue fw-bold fs-3 m-0">
                      {loading ? "..." : childcarePlace.totalCapacity ?? 0}
                    </p>
                  </div>
                </div>
              </div>

              {/* Healthcare column */}
              <div className="d-flex flex-column gap-3" style={{ width: "38%" }}>
                <div
                  className="text-center border border-2 rounded-4 px-5 py-3"
                  style={{ minHeight: "300px" }}
                >
                  <h3 className="mb-3">
                    {healthcarePlace.title ?? "عناية مركزة"}
                  </h3>
                  <div className="d-flex flex-column gap-3">
                    {healthcareItems.length > 0 ? (
                      healthcareItems.map((item) => (
                        <div
                          key={item.key}
                          className="d-flex justify-content-between align-items-center border border-1 rounded-4 py-2 px-3 box-shadow-Blue-small"
                        >
                          <h5 className="primary-Blue">{item.icon} {item.title}</h5>
                          <p className="m-0 fs-4 fw-bold secondary-Green">
                            {loading ? "..." : item.capacity}
                          </p>
                        </div>
                      ))
                    ) : (
                      <>
                        <div className="d-flex justify-content-between align-items-center border border-1 rounded-4 py-2 px-3 box-shadow-Blue-small">
                          <h5 className="primary-Blue">🏥 عناية مركزة للكبار (ICU)</h5>
                          <p className="m-0 fs-4 fw-bold secondary-Green">0</p>
                        </div>
                        <div className="d-flex justify-content-between align-items-center border border-1 rounded-4 py-2 px-3 box-shadow-Blue-small">
                          <h5 className="primary-Blue">❤️ عناية القلب (CCU)</h5>
                          <p className="m-0 fs-4 fw-bold secondary-Green">0</p>
                        </div>
                        <div className="d-flex justify-content-between align-items-center border border-1 rounded-4 py-2 px-3 box-shadow-Blue-small">
                          <h5 className="primary-Blue">👶 عناية أطفال (PICU)</h5>
                          <p className="m-0 fs-4 fw-bold secondary-Green">0</p>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div
                  className="bg-body-tertiary py-4 px-3 text-center border border-2 rounded-4 w-50 mx-auto mt-3 d-flex flex-column justify-content-center align-items-center gap-2"
                  style={{ minHeight: "160px", width: "52%" }}
                >
                  <h5 className="fw-bold">عدد الاسره الكلي للعناية</h5>
                  <div className="bg-white px-3 py-1 border border-2 rounded-4 d-flex align-items-center justify-content-center mt-1 w-100">
                    <p className="primary-Blue fw-bold fs-3 m-0">
                      {loading ? "..." : healthcarePlace.totalCapacity ?? 0}
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* ── Part 3: Charts ── */}
        <Part3Charts homeData={homeData} loading={loading} />

      </div>

      {/* ── Edit Modal ── */}
      {showEditModal && (
        <div
          style={{
            position: "fixed", inset: 0,
            backgroundColor: "rgba(0,0,0,0.45)",
            zIndex: 9999,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
          onClick={(e) => { if (e.target === e.currentTarget) setShowEditModal(false); }}
        >
          <div
            className="bg-white rounded-5 p-4 shadow-lg"
            style={{ width: "800px", maxWidth: "95vw", direction: "rtl", position: "relative" }}
          >
            <button
              onClick={() => setShowEditModal(false)}
              className="btn-close position-absolute"
              style={{ top: "13px", left: "10px" }}
            />

            <div className="d-flex gap-4 mt-3">

              {/* Childcare column */}
              <div style={{ flex: 1 }} className="d-flex flex-column gap-3 border border-1 rounded-4 py-3 px-3 box-shadow-Blue-small">
                <h5 className="fw-bold text-center mb-3">
                  {homeData?.places?.childcare?.title ?? "حضانات أطفال"}
                </h5>
                <div className="d-flex flex-column gap-4">
                  {(homeData?.places?.childcare?.items ?? []).map((item) => (
                    <div
                      key={item.key}
                      className="d-flex align-items-center justify-content-between border border-1 rounded-4 py-2 px-3"
                    >
                      <span className="text-muted" style={{ fontSize: "17px" }}>
                        {item.icon} {item.shortTitle}
                      </span>
                      <input
                        type="number"
                        min={0}
                        value={editValues[item.key] ?? item.capacity}
                        onChange={(e) =>
                          setEditValues((prev) => ({ ...prev, [item.key]: e.target.value }))
                        }
                        className="form-control text-center fw-bold"
                        style={{
                          width: "64px",
                          border: "2px solid #ccc",
                          borderRadius: "12px",
                          fontSize: "16px",
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Healthcare column */}
              <div style={{ flex: 1 }} className="border border-1 rounded-4 py-3 px-3 box-shadow-Blue-small">
                <h5 className="fw-bold text-center mb-3">
                  {homeData?.places?.healthcare?.title ?? "عناية مركزة"}
                </h5>
                <div className="d-flex flex-column gap-2">
                  {(homeData?.places?.healthcare?.items ?? []).map((item) => (
                    <div
                      key={item.key}
                      className="d-flex align-items-center justify-content-between border border-1 rounded-4 py-2 px-3"
                    >
                      <span className="text-muted" style={{ fontSize: "17px" }}>
                        {item.icon} {item.shortTitle}
                      </span>
                      <input
                        type="number"
                        min={0}
                        value={editValues[item.key] ?? item.capacity}
                        onChange={(e) =>
                          setEditValues((prev) => ({ ...prev, [item.key]: e.target.value }))
                        }
                        className="form-control text-center fw-bold"
                        style={{
                          width: "64px",
                          border: "2px solid #ccc",
                          borderRadius: "12px",
                          fontSize: "16px",
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {saveError && (
              <div className="alert alert-danger mt-3 text-center py-2" role="alert">
                {saveError}
              </div>
            )}

            <div className="d-flex justify-content-center mt-4">
              <button
                onClick={handleSave}
                disabled={saving}
                className="px-5 py-2 fw-bold text-white rounded-4 btn-Blue-card border-0"
                style={{ fontSize: "16px", minWidth: "140px" }}
              >
                {saving ? "جاري الحفظ..." : "حفظ"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ── Chart colors ──────────────────────────────────────────────────────────
const SERIES_COLORS = {
  normal: "#82C45E",
  nicu:   "#9E9E9E",
  icu:    "#4FC3F7",
  ccu:    "#EF5350",
  picu:   "#26C6DA",
};

// ── Part 3: Charts ────────────────────────────────────────────────────────
function Part3Charts({ homeData, loading }) {
  const weekly    = homeData?.charts?.weeklyReservations    ?? null;
  const occupancy = homeData?.charts?.dailySectionOccupancy ?? null;

  const weeklyData = weekly
    ? weekly.labels.map((label, i) => {
        const row = { label };
        weekly.series.forEach((s) => { row[s.key] = s.data[i]; });
        return row;
      })
    : [];

  const occupancyData = occupancy
    ? occupancy.labels.map((label, i) => {
        const row = { label };
        occupancy.series.forEach((s) => { row[s.key] = s.data[i]; });
        return row;
      })
    : [];

  const sectionKeyMap = {
    "حضانات أطفال": "normal",
    "NICU":          "nicu",
    "ICU":           "icu",
    "CCU":           "ccu",
    "PICU":          "picu",
  };

  return (
    <div className="part3-home-hospital p-5 d-flex flex-column align-items-center justify-content-center">
      <div
        className="rounded-5 bg-white w-100 border-Green p-5 d-flex align-items-center justify-content-center gap-5"
        style={{ direction: "rtl" }}
      >

        {/* Daily section occupancy */}
        <div className="d-flex flex-column align-items-center justify-content-center text-center" style={{ flex: 1 }}>
          <div className="bg-primary-Blue rounded-5 px-3 py-2 mb-4 d-flex align-items-center justify-content-center">
            <p className="text-white m-0">إشغال الأقسام الحالي</p>
          </div>

          {loading || !occupancyData.length ? (
            <div className="text-muted py-5">{loading ? "جاري التحميل..." : "لا توجد بيانات"}</div>
          ) : (
            <div className="d-flex gap-3 w-100">
              <div style={{ flex: 1 }}>
                <p className="text-muted small mb-1" style={{ fontSize: "11px" }}>Unit: الاشغال</p>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={occupancyData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="label" tick={{ fontSize: 11, fontFamily: "inherit" }} />
                    <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="occupied"
                      name="الحجوزات"
                      stroke="#4FC3F7"
                      strokeWidth={2}
                      dot={{ r: 4, fill: "#4FC3F7" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div style={{ flex: 1 }}>
                <p className="text-muted small mb-1" style={{ fontSize: "11px" }}>Unit: الاشغال</p>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={occupancyData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="label" tick={{ fontSize: 11, fontFamily: "inherit" }} />
                    <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                    <Tooltip />
                    <Legend
                      wrapperStyle={{ fontSize: "11px", direction: "rtl" }}
                      formatter={(value, entry) => entry.payload?.label ?? value}
                    />
                    {(occupancy?.labels ?? []).map((lbl) => {
                      const key   = sectionKeyMap[lbl] ?? lbl;
                      const color = SERIES_COLORS[key] ?? "#aaa";
                      return (
                        <Bar
                          key={lbl}
                          dataKey={(row) => (row.label === lbl ? row.available : 0)}
                          name={lbl}
                          fill={color}
                          radius={[4, 4, 0, 0]}
                          maxBarSize={28}
                        />
                      );
                    })}
                  </BarChart>
                </ResponsiveContainer>
                <div className="d-flex flex-wrap justify-content-center gap-2 mt-2" style={{ fontSize: "11px" }}>
                  {(occupancy?.labels ?? []).map((lbl) => {
                    const key = sectionKeyMap[lbl] ?? lbl;
                    return (
                      <span key={lbl} className="d-flex align-items-center gap-1">
                        <span style={{ width: 10, height: 10, borderRadius: 2, background: SERIES_COLORS[key] ?? "#aaa", display: "inline-block" }} />
                        {lbl}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Weekly reservations */}
        <div className="d-flex flex-column align-items-center justify-content-center text-center" style={{ flex: 1 }}>
          <div className="bg-primary-Blue rounded-5 px-3 py-2 mb-4 d-flex align-items-center justify-content-center">
            <p className="text-white m-0">الحجوزات الاسبوعية</p>
          </div>

          {loading || !weeklyData.length ? (
            <div className="text-muted py-5">{loading ? "جاري التحميل..." : "لا توجد بيانات"}</div>
          ) : (
            <>
              <p className="text-muted small mb-1 align-self-start" style={{ fontSize: "11px" }}>Unit: الحجوزات</p>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={weeklyData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="label" tick={{ fontSize: 11, fontFamily: "inherit" }} />
                  <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: "11px", direction: "rtl" }} />
                  {(weekly?.series ?? []).map((s) => (
                    <Bar
                      key={s.key}
                      dataKey={s.key}
                      name={s.name}
                      fill={SERIES_COLORS[s.key] ?? "#aaa"}
                      radius={[4, 4, 0, 0]}
                      maxBarSize={18}
                    />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            </>
          )}
        </div>

      </div>
    </div>
  );
}