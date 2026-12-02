"use client";

import React, { useState } from "react";
import { ShieldCheck, X, FileText } from "lucide-react";

export const CONSENT_TEXT = `By submitting this form, I consent to receiving communications from Galactic 3D regarding industrial manufacturing services, additive manufacturing solutions, DMLS metal printing, training programs, events, consultations, quotations, career opportunities, certifications, and other relevant business communications via Email, Phone, SMS, or WhatsApp.

I understand that my name, phone number, email address, company information, resume (if uploaded), and other submitted details may be processed solely for communication, recruitment, customer support, quotation requests, training enrollment, project discussions, and related business purposes.

My information will not be sold to third parties and will only be shared with authorized service providers when required for communication delivery or business operations.

Submitting this form does not guarantee employment, admission into training programs, project selection, partnership approval, quotation acceptance, certification issuance, or participation in any Galactic 3D activity.

By submitting this form, I agree to receive email notifications, WhatsApp messages, phone calls, and SMS communications related to my inquiry or application.`;

const ACCEPT_VALUE = "YES I ACCEPT";

/*
  Checkbox consent. Works with both prop styles used in the project:
    A) value + onChange(val, isValid)            (careers, EmailTeamModal)
    B) consentText/setConsentText/setConsentValid (training)
  When ticked  -> text = "YES I ACCEPT", valid = true
  When cleared -> text = "",             valid = false
*/
export default function ConsentBox({
  value,
  onChange,
  error,
  consentText,
  setConsentText,
  setConsentValid,
  consentValid,
  consentError,
}) {
  const [showPolicyModal, setShowPolicyModal] = useState(false);
  const [localChecked, setLocalChecked] = useState(false);

  const hasError = Boolean(error ?? consentError);

  const externalText = value !== undefined ? value : consentText;
  const isControlled =
    externalText !== undefined || consentValid !== undefined;

  const isAccepted = isControlled
    ? String(externalText ?? "").trim().toUpperCase() === ACCEPT_VALUE ||
      consentValid === true
    : localChecked;

  const handleToggle = (e) => {
    const checked = e.target.checked;
    const val = checked ? ACCEPT_VALUE : "";

    setLocalChecked(checked);
    if (onChange) onChange(val, checked);
    if (setConsentText) setConsentText(val);
    if (setConsentValid) setConsentValid(checked);
  };

  return (
    <div className="w-full my-4 font-sans text-left relative">
      <div
        className={`p-4 sm:p-5 rounded-2xl bg-gray-50 border transition-all ${
          hasError
            ? "border-red-500 bg-red-50/20"
            : isAccepted
            ? "border-emerald-500 bg-emerald-50/10"
            : "border-gray-200 focus-within:border-[#D32F2F] focus-within:bg-white"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h4 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#111111]">
            DATA PRIVACY CONSENT
          </h4>

          {/* INLINE REVIEW POLICY BUTTON */}
          <button
            type="button"
            onClick={() => setShowPolicyModal(!showPolicyModal)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E53935] bg-white text-[#E53935] hover:bg-red-50 text-xs font-bold transition shadow-2xs cursor-pointer active:scale-95"
          >
            <FileText size={14} />
            <span>{showPolicyModal ? "Hide Policy" : "Review Policy"}</span>
          </button>
        </div>

        <label
          htmlFor="consentCheckbox"
          className="flex items-start gap-3 cursor-pointer select-none"
        >
          <input
            type="checkbox"
            id="consentCheckbox"
            checked={isAccepted}
            onChange={handleToggle}
            className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-gray-300 accent-[#D32F2F]"
          />
          <span className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            <span className="font-extrabold text-[#111111]">YES, I ACCEPT</span>
            {" "}the data privacy and communication terms.
          </span>
        </label>

        {/* IN-PLACE POLICY POPUP BOX */}
        {showPolicyModal && (
          <div className="mt-3 p-4 sm:p-5 rounded-2xl bg-white border-2 border-[#D32F2F] shadow-xl animate-in fade-in zoom-in-95 duration-200 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-[#D32F2F]" />
                <span className="text-xs sm:text-sm font-extrabold uppercase text-[#111111]">
                  Data Privacy &amp; Communication Terms
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowPolicyModal(false)}
                className="w-7 h-7 rounded-full bg-gray-100 hover:bg-[#D32F2F] text-gray-500 hover:text-white flex items-center justify-center transition cursor-pointer"
                aria-label="Close policy"
              >
                <X size={15} />
              </button>
            </div>

            <div className="max-h-52 overflow-y-auto space-y-2 pr-1 text-xs text-gray-600 leading-relaxed font-sans border-b border-gray-100 pb-3">
              {CONSENT_TEXT.split("\n\n").map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => setShowPolicyModal(false)}
                className="px-4 py-1.5 rounded-lg bg-[#D32F2F] hover:bg-red-700 text-white text-xs font-bold transition shadow-xs cursor-pointer"
              >
                Close Policy
              </button>
            </div>
          </div>
        )}
      </div>

      {/* VALIDATION ERROR MESSAGE */}
      {hasError && (
        <p className="mt-2 text-xs font-bold text-[#D32F2F] flex items-center gap-1">
          Please tick the checkbox to accept and proceed.
        </p>
      )}
    </div>
  );
}