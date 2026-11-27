"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { 
  Search, Plus, Building2, MapPin, Calendar, 
  CheckCircle2, Clock, AlertCircle, X, Calculator, MessageSquare, Loader2,
  Edit3, Trash2, Eye, UserPlus, EyeIcon, EyeOff, ShieldCheck,
  Upload, Image as ImageIcon, Sparkles
} from "lucide-react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { api } from "@/lib/api";
import { formatMoney, whatsappLink } from "@/lib/market";
import { useSuperAdminCountry, withCountry } from "@/lib/super-admin-country";
import { useBodyScrollLock } from "@/lib/use-body-scroll-lock";
import { ModalPortal } from "@/components/ui/modal-portal";

function generateShortCode(schoolName: string): string {
  const clean = schoolName.trim().replace(/[^a-zA-Z0-9\s]/g, "");
  if (!clean) return "";
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length > 1) {
    return words.map(w => w[0]).join("").slice(0, 6).toUpperCase();
  }
  return clean.slice(0, 4).toUpperCase();
}

export default function SchoolsPage() {
  const { country, countries, defaultCountry, packFor, query } = useSuperAdminCountry();
  const [schools, setSchools] = useState<any[]>([]);
  // Server-side totals for the selected country; currency is null when they mix currencies.
  const [listTotals, setListTotals] = useState<{ currency: string | null; paid: number; contract: number }>({
    currency: null, paid: 0, contract: 0,
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showAdminPassword, setShowAdminPassword] = useState(false);
  const schoolContractTriggerRef = useRef<HTMLButtonElement>(null);
  const schoolContractDialogRef = useRef<HTMLDivElement>(null);

  const handleSchoolContractOpenChange = (open: boolean) => {
    setIsModalOpen(open);
  };

  const restoreSchoolContractFocus = (event: Event) => {
    event.preventDefault();
    schoolContractTriggerRef.current?.focus({ preventScroll: true });
  };

  const focusSchoolContractDialog = (event: Event) => {
    event.preventDefault();
    schoolContractDialogRef.current?.focus({ preventScroll: true });
  };

  // Edit Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingSchool, setEditingSchool] = useState<any>(null);
  const [editFormData, setEditFormData] = useState({
    name: "",
    code: "",
    logo: "",
    principal_name: "",
    phone: "",
    email: "",
    city: "",
    state: "",
    country_code: "",
    address: "",
    status: "Active",
    contract_amount: 0,
    paid_amount: 0,
  });

  useBodyScrollLock(isModalOpen || isEditModalOpen);

  const fetchSchools = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get(withCountry("/super-admin/schools?per_page=100", query));
      setSchools(res?.data || []);
      setListTotals({
        currency: res?.currency ?? null,
        paid: Number(res?.totals?.paid_amount || 0),
        contract: Number(res?.totals?.contract_amount || 0),
      });
    } catch (err: any) {
      setError(err?.message || "Failed to load schools from database.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchools();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  // New Contract Form State
  const [formData, setFormData] = useState({
    name: "",
    code: "",
    logo: "",
    isCodeManual: false,
    admin: "",
    phone: "",
    email: "",
    countryCode: "",
    location: "",
    students: 1000,
    teachers: 60,
    perStudentFee: 20,
    saasSharePercent: 50,
    contractDurationMonths: 12,
    contractStart: new Date().toISOString().split("T")[0],
    // School Admin Account Credentials
    adminFullName: "",
    adminEmail: "",
    adminPassword: "",
    adminPasswordConfirm: "",
  });

  // New schools default to the country being viewed; the form can change it.
  const formCountry = formData.countryCode || country || defaultCountry;
  const formPack = packFor(formCountry);
  const formCurrency = formPack?.currency || listTotals.currency || "PKR";
  const formLocationPlaceholder = formPack?.region_label ? `City, ${formPack.region_label}` : "City";

  // Derived calculations for form
  const saasFeePerStudent = Math.round((formData.perStudentFee * formData.saasSharePercent) / 100);
  const monthlySaaSRevenue = formData.students * saasFeePerStudent;
  const totalContractValue = monthlySaaSRevenue * formData.contractDurationMonths;

  const handleCreateContract = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!formData.name || !formData.admin) {
      setFormError("School name and principal name are required.");
      return;
    }
    if (!formData.adminFullName.trim()) {
      setFormError("Admin full name is required.");
      return;
    }
    if (!formData.adminEmail.trim()) {
      setFormError("Admin email / login username is required.");
      return;
    }
    if (!formData.adminPassword) {
      setFormError("Admin password is required.");
      return;
    }
    if (formData.adminPassword.length < 6) {
      setFormError("Password must be at least 6 characters.");
      return;
    }
    if (formData.adminPassword !== formData.adminPasswordConfirm) {
      setFormError("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      const randNum = Math.floor(100 + Math.random() * 900);
      const cleanName = formData.name.toLowerCase().replace(/[^a-z0-9]/g, '') || "school";
      const shortCode = (formData.code.trim() || generateShortCode(formData.name) || "SCH").toUpperCase().slice(0, 16);
      const code = shortCode;
      const schoolEmail = formData.email?.trim() || `${cleanName}${randNum}@school.edu`;

      await api.post("/super-admin/schools", {
        name: formData.name,
        code,
        logo: formData.logo || null,
        email: schoolEmail,
        phone: formData.phone.trim() || null,
        principal_name: formData.admin,
        country_code: formCountry,
        city: formData.location.split(",")[0]?.trim() || null,
        state: formData.location.split(",")[1]?.trim() || null,
        plan: "Standard",
        contract_amount: totalContractValue,
        contract_start: formData.contractStart,
        contract_duration_months: formData.contractDurationMonths,
        per_student_fee: formData.perStudentFee,
        school_share_percent: 100 - formData.saasSharePercent,
        saas_share_percent: formData.saasSharePercent,
        billing_cycle: "Monthly",
        admin_name: formData.adminFullName.trim(),
        admin_email: formData.adminEmail.trim(),
        admin_password: formData.adminPassword,
        admin_password_confirmation: formData.adminPasswordConfirm,
      });

      const createdEmail = formData.adminEmail.trim();

      setIsModalOpen(false);
      setFormError("");
      setFormData({
        name: "",
        code: "",
        logo: "",
        isCodeManual: false,
        admin: "",
        phone: "",
        email: "",
        countryCode: "",
        location: "",
        students: 1000,
        teachers: 60,
        perStudentFee: 20,
        saasSharePercent: 50,
        contractDurationMonths: 12,
        contractStart: new Date().toISOString().split("T")[0],
        adminFullName: "",
        adminEmail: "",
        adminPassword: "",
        adminPasswordConfirm: "",
      });
      setShowAdminPassword(false);
      setSuccessMsg(`School created successfully! Admin login: ${createdEmail}`);
      setTimeout(() => setSuccessMsg(""), 8000);
      await fetchSchools();
    } catch (err: any) {
      // Surface backend validation errors clearly
      const data = err?.data;
      if (data?.errors) {
        const messages = Object.values(data.errors).flat().join(" ");
        setFormError(messages || err?.message || "Failed to create school contract.");
      } else {
        setFormError(err?.message || "Failed to create school contract.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const openEditModal = (school: any) => {
    setEditingSchool(school);
    setEditFormData({
      name: school.name || "",
      code: school.code || "",
      logo: school.logo || "",
      principal_name: school.principal_name || "",
      phone: school.phone || "",
      email: school.email || "",
      city: school.city || "",
      state: school.state || "",
      country_code: school.country_code || defaultCountry,
      address: school.address || "",
      status: school.status || "Active",
      contract_amount: Number(school.contract_amount || 0),
      paid_amount: Number(school.paid_amount || 0),
    });
    setIsEditModalOpen(true);
  };

  const handleUpdateSchool = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSchool) return;

    setSubmitting(true);
    try {
      await api.put(`/super-admin/schools/${editingSchool.id}`, {
        name: editFormData.name,
        code: editFormData.code,
        logo: editFormData.logo,
        principal_name: editFormData.principal_name,
        phone: editFormData.phone,
        email: editFormData.email,
        city: editFormData.city,
        state: editFormData.state,
        country_code: editFormData.country_code,
        address: editFormData.address,
        status: editFormData.status,
        contract_amount: editFormData.contract_amount,
        paid_amount: editFormData.paid_amount,
      });

      setIsEditModalOpen(false);
      setEditingSchool(null);
      await fetchSchools();
    } catch (err: any) {
      // e.g. "This school already has fee or payment records in PKR..." for a country change.
      const details = err?.data?.errors ? Object.values(err.data.errors).flat().join(" ") : "";
      alert(details || err?.message || "Failed to update school.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteSchool = async (schoolId: number, schoolName: string) => {
    if (!confirm(`Are you sure you want to delete "${schoolName}"? This will deactivate the institution.`)) {
      return;
    }

    try {
      await api.delete(`/super-admin/schools/${schoolId}`);
      await fetchSchools();
    } catch (err: any) {
      alert(err?.message || "Failed to delete school.");
    }
  };

  const filteredSchools = schools.filter((school) => {
    const nameMatch = (school.name || "").toLowerCase().includes(searchTerm.toLowerCase());
    const locMatch = ((school.city || "") + " " + (school.state || "")).toLowerCase().includes(searchTerm.toLowerCase());
    const adminMatch = (school.principal_name || "").toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSearch = nameMatch || locMatch || adminMatch;
    
    const status = (school.status || "Active").toLowerCase();
    const matchesStatus = statusFilter === "all" || status === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const totalManagedStudents = schools.reduce((a, s) => a + Number(s.students_count || 0), 0);
  // Money totals come from the server so they never add AED to PKR.
  const listMoney = (v: number, opts?: { compact?: boolean }) =>
    listTotals.currency ? formatMoney(v, listTotals.currency, opts) : "Mixed currencies";
  const now = new Date();

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif text-[#23201B] mb-1">
            School Contracts & Revenue Shares
          </h1>
          <p className="text-[#706B62] text-sm">
            Manage school deals, student capacity tiers, and revenue split terms.
          </p>
        </div>
        
        <button 
          ref={schoolContractTriggerRef}
          onClick={() => handleSchoolContractOpenChange(true)}
          className="bg-[#23201B] hover:bg-[#3D382F] text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-md hover:shadow-lg transition-all flex items-center gap-2"
        >
          <Plus size={15} />
          <span>New School Contract</span>
        </button>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
          {error}
        </div>
      )}

      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-in fade-in slide-in-from-top-2 duration-300">
          <CheckCircle2 size={16} className="flex-shrink-0" />
          <span>{successMsg}</span>
          <button onClick={() => setSuccessMsg("")} className="ml-auto text-emerald-500 hover:text-emerald-700"><X size={14} /></button>
        </div>
      )}

      {/* ── Summary Ribbon ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-4 rounded-2xl border border-[#EBE5D9] shadow-xs">
        <div>
          <span className="text-[10px] font-bold text-[#8C847B] uppercase tracking-wider block">Total Active Schools</span>
          <div className="font-serif font-bold text-xl text-[#23201B]">{schools.length} Institutions</div>
        </div>
        <div>
          <span className="text-[10px] font-bold text-[#8C847B] uppercase tracking-wider block">Managed Students</span>
          <div className="font-serif font-bold text-xl text-[#23201B]">
            {totalManagedStudents.toLocaleString()}
          </div>
        </div>
        <div>
          <span className="text-[10px] font-bold text-[#8C847B] uppercase tracking-wider block">Total Realized Revenue</span>
          <div className="font-serif font-bold text-xl text-emerald-700">
            {listMoney(listTotals.paid)}
          </div>
        </div>
        <div>
          <span className="text-[10px] font-bold text-[#8C847B] uppercase tracking-wider block">Annual Contract Pipeline</span>
          <div className="font-serif font-bold text-xl text-[#996B1E]">
            {listMoney(listTotals.contract, { compact: true })}
          </div>
        </div>
      </div>

      {/* ── Contracts Directory & Table ── */}
      <div className="bg-white rounded-2xl border border-[#EBE5D9] shadow-xs overflow-hidden flex flex-col">
        
        {/* Filters/Search Bar */}
        <div className="p-4 border-b border-[#EBE5D9] flex flex-col sm:flex-row gap-3 justify-between items-center bg-[#FAF8F5]">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C847B]" size={15} />
            <input 
              type="text" 
              placeholder="Search by school name, principal, city..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-[#D9D4CC] rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#C4993C]/30 focus:border-[#C4993C] transition-all placeholder:text-[#8C847B] text-[#23201B]"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            {["all", "active", "pending"].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${
                  statusFilter === st
                    ? "bg-[#23201B] text-white"
                    : "bg-white border border-[#D9D4CC] text-[#706B62] hover:bg-[#FAF8F5]"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Table View */}
        <div className="overflow-x-auto">
          {loading ? (
            <div className="py-16 text-center text-[#706B62]">
              <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2 text-[#C4993C]" />
              <p className="text-xs">Loading real schools from database...</p>
            </div>
          ) : (
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-[#FAF8F5] border-b border-[#EBE5D9] text-[#706B62]">
                  <th className="text-left py-3.5 px-5 font-bold uppercase tracking-wider">Institution</th>
                  <th className="text-center py-3.5 px-3 font-bold uppercase tracking-wider">Students</th>
                  <th className="text-center py-3.5 px-3 font-bold uppercase tracking-wider">Revenue Split</th>
                  <th className="text-center py-3.5 px-4 font-bold uppercase tracking-wider">Contract Progress</th>
                  <th className="text-right py-3.5 px-4 font-bold uppercase tracking-wider">Paid / Total Deal</th>
                  <th className="text-right py-3.5 px-5 font-bold uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2EFE9]">
                {filteredSchools.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-[#8C847B]">
                      No schools found in database matching criteria.
                    </td>
                  </tr>
                ) : filteredSchools.map((school) => {
                  const start = school.contract_start ? new Date(school.contract_start) : null;
                  const end = school.contract_end ? new Date(school.contract_end) : null;
                  const durationMonths = start && end ? Math.max(1, Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24 * 30))) : 12;
                  const monthsElapsed = start ? Math.max(0, Math.min(durationMonths, Math.round((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24 * 30)))) : 0;
                  const progressPercent = Math.min(100, Math.round((monthsElapsed / durationMonths) * 100));

                  return (
                    <tr key={school.id} className="hover:bg-[#FAF8F5]/80 transition-colors">
                      
                      {/* School & Admin */}
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3">
                          {school.logo ? (
                            <img
                              src={school.logo}
                              alt={school.name}
                              className="w-10 h-10 rounded-xl object-cover border border-[#EBE5D9] shadow-xs flex-shrink-0 bg-white"
                              onError={(e) => {
                                (e.currentTarget as HTMLElement).style.display = 'none';
                              }}
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-xl bg-[#FAF3E5] border border-[#EBE5D9] flex items-center justify-center text-[#996B1E] font-bold text-xs tracking-wider flex-shrink-0">
                              {school.code ? school.code.slice(0, 4) : <Building2 size={18} />}
                            </div>
                          )}
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-sm text-[#23201B]">{school.name}</span>
                              {school.code && (
                                <span className="text-[10px] font-mono font-semibold px-1.5 py-0.2 rounded bg-[#FAF3E5] text-[#996B1E] border border-[#EBE5D9]">
                                  {school.code}
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-[#706B62] flex items-center gap-2 mt-0.5">
                              <span>{school.principal_name || "School Principal"}</span>
                              <span>•</span>
                              <span className="flex items-center gap-1">
                                <MapPin size={10} />
                                {packFor(school.country_code)?.flag}{" "}
                                {[school.city, school.state].filter(Boolean).join(", ") || packFor(school.country_code)?.short_name || school.country}
                              </span>
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Students */}
                      <td className="py-4 px-3 text-center">
                        <span className="font-bold text-sm text-[#23201B]">{(school.students_count ?? 0).toLocaleString()}</span>
                        <span className="block text-[10px] text-[#8C847B]">{school.teachers_count ?? 0} faculty</span>
                      </td>

                      {/* Revenue Split */}
                      <td className="py-4 px-3 text-center">
                        <div className="inline-block p-1.5 rounded-lg bg-[#FAF3E5] border border-[#EBE5D9]">
                          <div className="font-bold text-[11px] text-[#996B1E]">
                            {formatMoney(school.per_student_fee || 20, school.currency)} / student
                          </div>
                          <div className="text-[10px] text-[#706B62] font-mono">
                            {Number(school.saas_share_percent || 50)}% SaaS share
                          </div>
                        </div>
                      </td>

                      {/* Contract Timeline (Months Elapsed) */}
                      <td className="py-4 px-4">
                        <div className="w-40 mx-auto">
                          <div className="flex justify-between text-[10px] font-bold mb-1 text-[#4A453E]">
                            <span>Month {monthsElapsed} of {durationMonths}</span>
                            <span>{progressPercent}%</span>
                          </div>
                          <div className="h-2 w-full bg-[#EBE5D9] rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-[#C4993C] to-[#D4A843] rounded-full"
                              style={{ width: `${progressPercent}%` }}
                            />
                          </div>
                          <div className="flex justify-between text-[9px] text-[#8C847B] mt-1">
                            <span>{school.contract_start ? String(school.contract_start).slice(0, 10) : "—"}</span>
                            <span>{school.contract_end ? String(school.contract_end).slice(0, 10) : "—"}</span>
                          </div>
                        </div>
                      </td>

                      {/* Paid / Total */}
                      <td className="py-4 px-4 text-right">
                        <div className="font-mono font-bold text-xs text-emerald-700">
                          {formatMoney(school.paid_amount, school.currency)}
                        </div>
                        <div className="text-[10px] text-[#8C847B]">
                          of {formatMoney(school.contract_amount, school.currency)}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <Link
                            href={`/super-admin-dashboard/schools/view/?id=${school.id}`}
                            className="px-2.5 py-1.5 rounded-lg bg-[#FAF3E5] border border-[#EBE5D9] text-[#996B1E] font-bold text-[11px] hover:bg-[#F3EBD9] transition-all flex items-center gap-1 shadow-xs"
                            title="View School Profile"
                          >
                            <Eye size={12} />
                            <span>Details</span>
                          </Link>

                          <button
                            onClick={() => openEditModal(school)}
                            className="p-1.5 rounded-lg border border-[#D9D4CC] bg-white text-slate-700 hover:bg-[#FAF8F5] hover:text-[#C4993C] transition-all shadow-xs"
                            title="Edit School Details"
                          >
                            <Edit3 size={13} />
                          </button>

                          <button
                            onClick={() => handleDeleteSchool(school.id, school.name)}
                            className="p-1.5 rounded-lg border border-red-200 bg-white text-red-600 hover:bg-red-50 transition-all shadow-xs"
                            title="Delete School"
                          >
                            <Trash2 size={13} />
                          </button>

                          {(() => {
                            // Message the school's own number (it used to open the Skoolms number).
                            const wa = whatsappLink(
                              school.phone,
                              `Hello ${school.principal_name || school.name}, this is regarding your Skoolms contract.`,
                              packFor(school.country_code)?.phone.code,
                            );
                            return wa ? (
                              <a
                                href={wa}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 rounded-lg border border-[#D9D4CC] bg-white text-[#23201B] hover:bg-[#FAF8F5] transition-all shadow-xs"
                                title="Contact via WhatsApp"
                              >
                                <MessageSquare size={13} className="text-[#C4993C]" />
                              </a>
                            ) : (
                              <span
                                className="p-1.5 rounded-lg border border-[#EBE5D9] bg-white opacity-40 cursor-not-allowed"
                                title="No phone number on file for this school"
                              >
                                <MessageSquare size={13} className="text-[#8C847B]" />
                              </span>
                            );
                          })()}
                        </div>
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

      </div>

      {/* ── Add New School Contract Modal ── */}
      <DialogPrimitive.Root
        open={isModalOpen}
        onOpenChange={(open) => {
          if (!open) {
            setIsModalOpen(false);
          }
        }}
      >
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px]" />
          <DialogPrimitive.Content
            ref={schoolContractDialogRef}
            tabIndex={-1}
            className="school-contract-dialog z-[60] rounded-3xl border border-[#EBE5D9] bg-white shadow-2xl outline-none"
            onOpenAutoFocus={focusSchoolContractDialog}
            onCloseAutoFocus={restoreSchoolContractFocus}
          >
            <div className="flex shrink-0 items-center justify-between border-b border-[#EBE5D9] px-6 pb-4 pt-6 sm:px-8 sm:pt-8">
              <div>
                <DialogPrimitive.Title className="font-serif font-bold text-xl text-[#23201B]">
                  New School Contract Agreement
                </DialogPrimitive.Title>
                <DialogPrimitive.Description className="text-xs text-[#706B62]">
                  Creates the school and its admin login.
                </DialogPrimitive.Description>
              </div>
              <button 
                onClick={() => handleSchoolContractOpenChange(false)}
                className="p-2 text-[#8C847B] hover:text-[#23201B] rounded-xl hover:bg-[#FAF8F5]"
                aria-label="Close school contract form"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateContract} className="flex min-h-0 flex-1 flex-col overflow-hidden">
              <div
                data-lenis-prevent
                className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-6 py-4 sm:px-8"
              >

              {formError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
                  <AlertCircle size={14} className="flex-shrink-0" />
                  <span>{formError}</span>
                </div>
              )}
              
              {/* ── School Name & Short Form ── */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#4A453E] mb-1">School Name *</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. Oakridge Grammar School"
                    value={formData.name}
                    onChange={e => {
                      const val = e.target.value;
                      const autoCode = generateShortCode(val);
                      setFormData(prev => ({
                        ...prev,
                        name: val,
                        ...(!prev.isCodeManual ? { code: autoCode } : {}),
                      }));
                    }}
                    className="w-full p-2.5 bg-[#FAF8F5] border border-[#D9D4CC] rounded-xl text-xs text-[#23201B] focus:bg-white focus:outline-none focus:border-[#C4993C]"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-[#4A453E]">Short Form *</label>
                    <span className="text-[10px] text-[#996B1E] font-semibold">Sidebar</span>
                  </div>
                  <div className="relative">
                    <input 
                      type="text" 
                      required 
                      maxLength={10}
                      placeholder="e.g. OGS"
                      value={formData.code}
                      onChange={e => setFormData({
                        ...formData,
                        code: e.target.value.toUpperCase().replace(/[^A-Z0-9\-]/g, ''),
                        isCodeManual: true,
                      })}
                      className="w-full p-2.5 bg-[#FAF8F5] border border-[#D9D4CC] rounded-xl text-xs font-mono font-bold tracking-wider text-[#23201B] focus:bg-white focus:outline-none focus:border-[#C4993C] uppercase"
                    />
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, code: generateShortCode(prev.name), isCodeManual: false }))}
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#FAF3E5] text-[#996B1E] hover:bg-[#F3EBD9]"
                      title="Regenerate from name"
                    >
                      Auto
                    </button>
                  </div>
                </div>
              </div>

              {/* ── School Brand Logo & Live Sidebar Preview ── */}
              <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#EBE5D9] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#996B1E]">
                    <ImageIcon size={14} />
                    <span>School Logo & Brand Identity</span>
                  </div>
                  <span className="text-[10px] text-[#706B62]">
                    Appears in school admin, teacher & student panels
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                  {/* Upload button & preview */}
                  <div className="sm:col-span-5 flex items-center gap-3">
                    <div className="relative w-16 h-16 rounded-2xl border-2 border-dashed border-[#D9D4CC] bg-white flex items-center justify-center overflow-hidden flex-shrink-0 group hover:border-[#C4993C] transition-colors">
                      {formData.logo ? (
                        <>
                          <img src={formData.logo} alt="School Logo" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, logo: "" }))}
                            className="absolute inset-0 bg-black/60 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-[10px] font-bold"
                          >
                            <X size={14} />
                          </button>
                        </>
                      ) : (
                        <label className="cursor-pointer w-full h-full flex flex-col items-center justify-center p-1 text-center text-[#8C847B] hover:text-[#C4993C]">
                          <Upload size={16} className="mb-0.5" />
                          <span className="text-[8px] font-bold leading-none">Upload</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={e => {
                              const file = e.target.files?.[0];
                              if (file) {
                                if (file.size > 2 * 1024 * 1024) {
                                  setFormError("Logo image size should be less than 2MB.");
                                  return;
                                }
                                const reader = new FileReader();
                                reader.onload = () => {
                                  setFormData(prev => ({ ...prev, logo: reader.result as string }));
                                  setFormError("");
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                          />
                        </label>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <label className="block text-[10px] font-bold text-[#706B62] mb-1">
                        Logo File / Image
                      </label>
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#D9D4CC] text-xs font-bold text-[#4A453E] hover:border-[#C4993C] cursor-pointer shadow-2xs">
                        <Upload size={12} />
                        <span>Choose Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={e => {
                            const file = e.target.files?.[0];
                            if (file) {
                              if (file.size > 2 * 1024 * 1024) {
                                setFormError("Logo image size should be less than 2MB.");
                                return;
                              }
                              const reader = new FileReader();
                              reader.onload = () => {
                                setFormData(prev => ({ ...prev, logo: reader.result as string }));
                                setFormError("");
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                        />
                      </label>
                      {formData.logo && (
                        <button
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, logo: "" }))}
                          className="block text-[10px] text-red-600 hover:underline mt-1 font-semibold"
                        >
                          Remove logo
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Panel Sidebar Mock Preview */}
                  <div className="sm:col-span-7 bg-[#1A1A1A] p-2.5 rounded-2xl border border-white/10 flex items-center gap-2.5">
                    {formData.logo ? (
                      <img
                        src={formData.logo}
                        alt="Logo Preview"
                        className="w-9 h-9 rounded-xl object-cover border border-white/15 bg-white/10 flex-shrink-0"
                      />
                    ) : (
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#C4993C] to-[#D4A843] flex items-center justify-center text-white font-bold text-xs tracking-wider flex-shrink-0 shadow-md">
                        {formData.code || "SK"}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="font-sora font-bold text-white text-xs truncate">
                        {formData.name || "Your School Name"}
                      </div>
                      <div className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full bg-amber-100/10 text-amber-400 font-mono uppercase tracking-wide mt-0.5 inline-block">
                        School Admin
                      </div>
                    </div>
                    <span className="text-[9px] text-white/40 font-mono hidden md:inline-block">
                      Panel Preview
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A453E] mb-1">Principal / Admin Name *</label>
                <input 
                  type="text" 
                  required 
                  placeholder="e.g. Dr. Salman Khan"
                  value={formData.admin}
                  onChange={e => {
                    const val = e.target.value;
                    setFormData(prev => ({
                      ...prev,
                      admin: val,
                      // Auto-prefill Admin Full Name if the user hasn't manually edited it yet
                      ...(prev.adminFullName === "" || prev.adminFullName === prev.admin ? { adminFullName: val } : {}),
                    }));
                  }}
                  className="w-full p-2.5 bg-[#FAF8F5] border border-[#D9D4CC] rounded-xl text-xs text-[#23201B] focus:bg-white focus:outline-none focus:border-[#C4993C]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A453E] mb-1">Country *</label>
                <select
                  value={formCountry}
                  onChange={e => setFormData({ ...formData, countryCode: e.target.value })}
                  className="w-full p-2.5 bg-[#FAF8F5] border border-[#D9D4CC] rounded-xl text-xs text-[#23201B] focus:bg-white focus:outline-none focus:border-[#C4993C]"
                >
                  {countries.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.name}{c.ready ? "" : " (draft)"}
                    </option>
                  ))}
                </select>
                {formPack && (
                  <p className="text-[10px] text-[#706B62] mt-1">
                    The school&apos;s portal will use {formPack.currency}, {formPack.national_id.label} and {formPack.tax.name}.
                    {" "}This can&apos;t be changed after money is recorded.
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#4A453E] mb-1">Contact Phone</label>
                  <input
                    type="text"
                    placeholder={formPack?.phone.placeholder || "Phone number"}
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    className="w-full p-2.5 bg-[#FAF8F5] border border-[#D9D4CC] rounded-xl text-xs text-[#23201B] focus:bg-white focus:outline-none focus:border-[#C4993C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4A453E] mb-1">City / Location</label>
                  <input
                    type="text"
                    placeholder={formLocationPlaceholder}
                    value={formData.location}
                    onChange={e => setFormData({...formData, location: e.target.value})}
                    className="w-full p-2.5 bg-[#FAF8F5] border border-[#D9D4CC] rounded-xl text-xs text-[#23201B] focus:bg-white focus:outline-none focus:border-[#C4993C]"
                  />
                </div>
              </div>

              {/* Revenue Split Configuration Card */}
              <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#EBE5D9] space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#996B1E]">
                  <Calculator size={14} />
                  <span>Revenue Split & Contract Modeling</span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-[#706B62] mb-1">Total Students</label>
                    <input 
                      type="number" 
                      min="50" 
                      value={formData.students}
                      onChange={e => setFormData({...formData, students: parseInt(e.target.value) || 0})}
                      className="w-full p-2 bg-white border border-[#D9D4CC] rounded-lg text-xs font-mono font-bold text-[#23201B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#706B62] mb-1">Per Student Fee ({formCurrency})</label>
                    <input 
                      type="number" 
                      min="1" 
                      value={formData.perStudentFee}
                      onChange={e => setFormData({...formData, perStudentFee: parseInt(e.target.value) || 0})}
                      className="w-full p-2 bg-white border border-[#D9D4CC] rounded-lg text-xs font-mono font-bold text-[#23201B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#706B62] mb-1">SaaS Share %</label>
                    <select
                      value={formData.saasSharePercent}
                      onChange={e => setFormData({...formData, saasSharePercent: parseInt(e.target.value) || 50})}
                      className="w-full p-2 bg-white border border-[#D9D4CC] rounded-lg text-xs font-bold text-[#23201B]"
                    >
                      <option value={30}>30% (70/30 Split)</option>
                      <option value={40}>40% (60/40 Split)</option>
                      <option value={50}>50% (50/50 Split)</option>
                      <option value={60}>60% (40/60 Split)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="block text-[10px] font-bold text-[#706B62] mb-1">Contract Duration</label>
                    <select
                      value={formData.contractDurationMonths}
                      onChange={e => setFormData({...formData, contractDurationMonths: parseInt(e.target.value) || 12})}
                      className="w-full p-2 bg-white border border-[#D9D4CC] rounded-lg text-xs font-bold text-[#23201B]"
                    >
                      <option value={6}>6 Months</option>
                      <option value={12}>12 Months (1 Year)</option>
                      <option value={24}>24 Months (2 Years)</option>
                      <option value={36}>36 Months (3 Years)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#706B62] mb-1">Contract Start Date</label>
                    <input 
                      type="date"
                      value={formData.contractStart}
                      onChange={e => setFormData({...formData, contractStart: e.target.value})}
                      className="w-full p-2 bg-white border border-[#D9D4CC] rounded-lg text-xs font-mono font-bold text-[#23201B]"
                    />
                  </div>
                </div>

                {/* Instant Calculation Output */}
                <div className="p-3 bg-white rounded-xl border border-[#EBE5D9] flex justify-between items-center text-xs">
                  <div>
                    <span className="text-[10px] text-[#706B62] block">Monthly SaaS Revenue:</span>
                    <strong className="text-emerald-700 font-mono font-bold">{formatMoney(monthlySaaSRevenue, formCurrency)}</strong>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-[#706B62] block">1-Year Total Contract Value:</span>
                    <strong className="text-[#996B1E] font-mono font-bold">{formatMoney(totalContractValue, formCurrency)}</strong>
                  </div>
                </div>
              </div>

              {/* ── School Admin Account Credentials ── */}
              <div className="p-4 rounded-2xl bg-[#F5F7FF] border border-[#D9DFF5] space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#4A5899]">
                  <ShieldCheck size={14} />
                  <span>School Admin Account Credentials</span>
                </div>
                <p className="text-[10px] text-[#706B62] -mt-1">
                  Create login credentials for the School Admin. They will use these to access the School Admin dashboard.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-[#706B62] mb-1">Admin Full Name *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Dr. Salman Khan"
                      value={formData.adminFullName}
                      onChange={e => setFormData({...formData, adminFullName: e.target.value})}
                      className="w-full p-2 bg-white border border-[#D9D4CC] rounded-lg text-xs text-[#23201B] focus:outline-none focus:border-[#4A5899]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#706B62] mb-1">Admin Email / Login Username *</label>
                    <input 
                      type="email" 
                      required
                      placeholder="e.g. admin@schoolname.edu"
                      value={formData.adminEmail}
                      onChange={e => setFormData({...formData, adminEmail: e.target.value})}
                      className="w-full p-2 bg-white border border-[#D9D4CC] rounded-lg text-xs text-[#23201B] focus:outline-none focus:border-[#4A5899]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-[#706B62] mb-1">Password *</label>
                    <div className="relative">
                      <input 
                        type={showAdminPassword ? "text" : "password"}
                        required
                        minLength={6}
                        placeholder="Min 6 characters"
                        value={formData.adminPassword}
                        onChange={e => setFormData({...formData, adminPassword: e.target.value})}
                        className="w-full p-2 pr-9 bg-white border border-[#D9D4CC] rounded-lg text-xs text-[#23201B] focus:outline-none focus:border-[#4A5899]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowAdminPassword(!showAdminPassword)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8C847B] hover:text-[#23201B]"
                      >
                        {showAdminPassword ? <EyeOff size={13} /> : <EyeIcon size={13} />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#706B62] mb-1">Confirm Password *</label>
                    <input 
                      type={showAdminPassword ? "text" : "password"}
                      required
                      minLength={6}
                      placeholder="Re-enter password"
                      value={formData.adminPasswordConfirm}
                      onChange={e => setFormData({...formData, adminPasswordConfirm: e.target.value})}
                      className={`w-full p-2 bg-white border rounded-lg text-xs text-[#23201B] focus:outline-none focus:border-[#4A5899] ${
                        formData.adminPasswordConfirm && formData.adminPassword !== formData.adminPasswordConfirm
                          ? "border-red-300 bg-red-50/50"
                          : formData.adminPasswordConfirm && formData.adminPassword === formData.adminPasswordConfirm
                            ? "border-emerald-300 bg-emerald-50/50"
                            : "border-[#D9D4CC]"
                      }`}
                    />
                    {formData.adminPasswordConfirm && formData.adminPassword !== formData.adminPasswordConfirm && (
                      <p className="text-[10px] text-red-500 mt-0.5">Passwords do not match</p>
                    )}
                    {formData.adminPasswordConfirm && formData.adminPassword === formData.adminPasswordConfirm && (
                      <p className="text-[10px] text-emerald-600 mt-0.5 flex items-center gap-1"><CheckCircle2 size={10} /> Passwords match</p>
                    )}
                  </div>
                </div>
              </div>

              </div>

              <div className="flex shrink-0 justify-end gap-3 border-t border-[#EBE5D9] bg-white px-6 py-4 sm:px-8">
                <button
                  type="button"
                  onClick={() => { handleSchoolContractOpenChange(false); setFormError(""); }}
                  className="px-4 py-2 border border-[#D9D4CC] text-[#706B62] rounded-xl text-xs font-bold hover:bg-[#FAF8F5]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 bg-[#23201B] hover:bg-[#3D382F] text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-md disabled:opacity-50"
                >
                  {submitting && <Loader2 size={13} className="animate-spin" />}
                  <span>Save Contract & Activate</span>
                </button>
              </div>

            </form>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>

      {/* ── Edit School Modal ── */}
      {isEditModalOpen && editingSchool && (
        <ModalPortal className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl border border-[#EBE5D9] shadow-2xl w-full max-w-xl p-6 sm:p-8 animate-in zoom-in-95 duration-200">
            
            <div className="flex items-center justify-between pb-4 border-b border-[#EBE5D9] mb-6">
              <div>
                <h3 className="font-serif font-bold text-xl text-[#23201B]">Edit School Information</h3>
                <p className="text-xs text-[#706B62]">Update institution profile, contact coordinates, and contract totals.</p>
              </div>
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="p-2 text-[#8C847B] hover:text-[#23201B] rounded-xl hover:bg-[#FAF8F5]"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleUpdateSchool} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#4A453E] mb-1">School Name *</label>
                  <input 
                    type="text" 
                    required 
                    value={editFormData.name}
                    onChange={e => setEditFormData({...editFormData, name: e.target.value})}
                    className="w-full p-2.5 bg-[#FAF8F5] border border-[#D9D4CC] rounded-xl text-xs text-[#23201B] focus:bg-white focus:outline-none focus:border-[#C4993C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4A453E] mb-1">Short Form *</label>
                  <input 
                    type="text" 
                    maxLength={10}
                    placeholder="e.g. OGS"
                    value={editFormData.code}
                    onChange={e => setEditFormData({...editFormData, code: e.target.value.toUpperCase().replace(/[^A-Z0-9\-]/g, '')})}
                    className="w-full p-2.5 bg-[#FAF8F5] border border-[#D9D4CC] rounded-xl text-xs font-mono font-bold uppercase tracking-wider text-[#23201B] focus:bg-white focus:outline-none focus:border-[#C4993C]"
                  />
                </div>
              </div>

              {/* Logo upload in Edit Modal */}
              <div className="p-3 rounded-2xl bg-[#FFFDF9] border border-[#EBE5D9] flex items-center gap-3">
                <div className="relative w-14 h-14 rounded-xl border border-dashed border-[#D9D4CC] bg-white flex items-center justify-center overflow-hidden flex-shrink-0 group">
                  {editFormData.logo ? (
                    <>
                      <img src={editFormData.logo} alt="Logo" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => setEditFormData({...editFormData, logo: ""})}
                        className="absolute inset-0 bg-black/60 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center text-[10px]"
                      >
                        <X size={12} />
                      </button>
                    </>
                  ) : (
                    <label className="cursor-pointer w-full h-full flex flex-col items-center justify-center text-[#8C847B] hover:text-[#C4993C]">
                      <Upload size={14} />
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={e => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = () => setEditFormData({...editFormData, logo: reader.result as string});
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-[#4A453E]">School Logo</div>
                  <p className="text-[10px] text-[#706B62]">Upload a PNG, JPG, or SVG to appear in dashboards.</p>
                </div>
                <label className="px-3 py-1.5 rounded-xl bg-white border border-[#D9D4CC] text-xs font-bold text-[#4A453E] hover:border-[#C4993C] cursor-pointer shadow-2xs">
                  Browse
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={e => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = () => setEditFormData({...editFormData, logo: reader.result as string});
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                </label>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A453E] mb-1">Principal / Admin Name</label>
                <input 
                  type="text" 
                  value={editFormData.principal_name}
                  onChange={e => setEditFormData({...editFormData, principal_name: e.target.value})}
                  className="w-full p-2.5 bg-[#FAF8F5] border border-[#D9D4CC] rounded-xl text-xs text-[#23201B] focus:bg-white focus:outline-none focus:border-[#C4993C]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#4A453E] mb-1">Contact Phone</label>
                  <input 
                    type="text" 
                    value={editFormData.phone}
                    onChange={e => setEditFormData({...editFormData, phone: e.target.value})}
                    className="w-full p-2.5 bg-[#FAF8F5] border border-[#D9D4CC] rounded-xl text-xs text-[#23201B] focus:bg-white focus:outline-none focus:border-[#C4993C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4A453E] mb-1">School Email *</label>
                  <input 
                    type="email" 
                    required
                    value={editFormData.email}
                    onChange={e => setEditFormData({...editFormData, email: e.target.value})}
                    className="w-full p-2.5 bg-[#FAF8F5] border border-[#D9D4CC] rounded-xl text-xs text-[#23201B] focus:bg-white focus:outline-none focus:border-[#C4993C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A453E] mb-1">Country</label>
                <select
                  value={editFormData.country_code}
                  onChange={e => setEditFormData({ ...editFormData, country_code: e.target.value })}
                  className="w-full p-2.5 bg-[#FAF8F5] border border-[#D9D4CC] rounded-xl text-xs text-[#23201B] focus:bg-white focus:outline-none focus:border-[#C4993C]"
                >
                  {countries.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.name}{c.ready ? "" : " (draft)"}
                    </option>
                  ))}
                </select>
                {editingSchool && editFormData.country_code !== editingSchool.country_code && (
                  <p className="text-[10px] text-amber-700 mt-1">
                    Amounts will be read as {packFor(editFormData.country_code)?.currency}. Schools that already have fee or payment records can&apos;t change country.
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#4A453E] mb-1">City</label>
                  <input
                    type="text"
                    value={editFormData.city}
                    onChange={e => setEditFormData({...editFormData, city: e.target.value})}
                    className="w-full p-2.5 bg-[#FAF8F5] border border-[#D9D4CC] rounded-xl text-xs text-[#23201B] focus:bg-white focus:outline-none focus:border-[#C4993C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4A453E] mb-1">Status</label>
                  <select
                    value={editFormData.status}
                    onChange={e => setEditFormData({...editFormData, status: e.target.value})}
                    className="w-full p-2.5 bg-[#FAF8F5] border border-[#D9D4CC] rounded-xl text-xs font-bold text-[#23201B] focus:bg-white focus:outline-none focus:border-[#C4993C]"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Suspended">Suspended</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#4A453E] mb-1">
                    Contract Total Deal ({packFor(editFormData.country_code)?.currency || editingSchool?.currency})
                  </label>
                  <input 
                    type="number" 
                    min="0"
                    value={editFormData.contract_amount}
                    onChange={e => setEditFormData({...editFormData, contract_amount: parseFloat(e.target.value) || 0})}
                    className="w-full p-2.5 bg-[#FAF8F5] border border-[#D9D4CC] rounded-xl text-xs font-mono font-bold text-[#23201B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4A453E] mb-1">
                    Total Paid ({packFor(editFormData.country_code)?.currency || editingSchool?.currency})
                  </label>
                  <input 
                    type="number" 
                    min="0"
                    value={editFormData.paid_amount}
                    onChange={e => setEditFormData({...editFormData, paid_amount: parseFloat(e.target.value) || 0})}
                    className="w-full p-2.5 bg-[#FAF8F5] border border-[#D9D4CC] rounded-xl text-xs font-mono font-bold text-emerald-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A453E] mb-1">Campus Address</label>
                <textarea 
                  rows={2}
                  value={editFormData.address}
                  onChange={e => setEditFormData({...editFormData, address: e.target.value})}
                  className="w-full p-2.5 bg-[#FAF8F5] border border-[#D9D4CC] rounded-xl text-xs text-[#23201B] focus:bg-white focus:outline-none focus:border-[#C4993C] resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#EBE5D9]">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 border border-[#D9D4CC] text-[#706B62] rounded-xl text-xs font-bold hover:bg-[#FAF8F5]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 bg-[#23201B] hover:bg-[#3D382F] text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-md disabled:opacity-50"
                >
                  {submitting && <Loader2 size={13} className="animate-spin" />}
                  <span>Save Changes</span>
                </button>
              </div>

            </form>
          </div>
        </ModalPortal>
      )}

    </div>
  );
}
