// diseaseInfo.js
//
// General, public-health-level reference info for the 19 categories the
// model was trained on. Used for the Q&A panel — everything here is
// educational background, not a diagnosis of the user's specific case,
// and every answer is written to point back to a real dermatologist.
// No external API required, so this always works offline.

export const DISCLAIMER =
  "This tool gives an AI-generated estimate for educational purposes only. " +
  "It is not a medical diagnosis. Please see a licensed dermatologist for " +
  "confirmation and treatment, especially for anything that changes, bleeds, " +
  "or doesn't heal.";

export const DISEASE_INFO = {
  "Acne and Rosacea Photos": {
    summary: "A group of common inflammatory skin conditions affecting the face, causing pimples, redness, or visible blood vessels.",
    causes: "Often linked to clogged pores, excess oil production, bacteria, hormones, or (for rosacea) triggers like heat, spicy food, and sun exposure.",
    severity: "Usually mild to moderate. Most cases are manageable with consistent skincare, though severe cystic acne can scar if untreated.",
    symptoms: "Pimples, blackheads, persistent facial redness, or visible small blood vessels, mainly on the face.",
    contagious: "No, neither acne nor rosacea is contagious.",
    care: "Gentle cleansing, avoiding harsh scrubbing, and over-the-counter treatments can help mild cases.",
    seeDoctor: "See a dermatologist if it's painful, scarring, or not improving with basic care.",
  },
  "Actinic Keratosis Basal Cell Carcinoma and other Malignant Lesions": {
    summary: "A category covering precancerous patches (actinic keratosis) and skin cancers, often from long-term sun exposure.",
    causes: "Cumulative UV exposure over years is the main driver.",
    severity: "Can range from a manageable precancerous spot to a serious skin cancer — this range is exactly why professional evaluation matters here, not self-assessment.",
    symptoms: "A rough, scaly patch, or a sore/growth that doesn't heal, changes shape, or bleeds easily.",
    contagious: "No.",
    care: "This category should not be self-managed.",
    seeDoctor: "See a dermatologist promptly for any new, changing, or non-healing spot — early evaluation matters most here.",
  },
  "Atopic Dermatitis Photos": {
    summary: "A chronic form of eczema causing dry, itchy, inflamed skin, often starting in childhood.",
    causes: "A mix of genetics, immune system factors, and environmental triggers (allergens, dry air, irritants).",
    severity: "Usually a manageable chronic condition with flare-ups, though severity varies a lot person to person.",
    symptoms: "Dry, itchy, red, inflamed skin, often in the creases of elbows and knees.",
    contagious: "No.",
    care: "Regular moisturizing and avoiding known triggers are the main day-to-day management.",
    seeDoctor: "See a doctor if itching disrupts sleep or the skin looks infected (increasing redness, warmth, pus).",
  },
  "Cellulitis Impetigo and other Bacterial Infections": {
    summary: "Bacterial skin infections ranging from surface-level (impetigo) to deeper tissue (cellulitis).",
    causes: "Bacteria (commonly Staph or Strep) entering through a break in the skin.",
    severity: "Can escalate quickly — impetigo is usually mild, but cellulitis can become serious if it spreads, so timely treatment matters.",
    symptoms: "Redness, warmth, swelling, or crusted sores, sometimes with pain or fever.",
    contagious: "Impetigo can spread by direct contact; cellulitis itself is not contagious.",
    care: "Keep the area clean and covered.",
    seeDoctor: "See a doctor soon — bacterial infections often need antibiotics, and cellulitis can spread quickly if untreated.",
  },
  "Eczema Photos": {
    summary: "An umbrella term for inflamed, itchy, dry skin conditions.",
    causes: "Genetics, immune response, and environmental irritants or allergens.",
    severity: "Typically mild to moderate and manageable, though it can flare unpredictably.",
    symptoms: "Dry, itchy, inflamed patches of skin that may crack or weep.",
    contagious: "No.",
    care: "Moisturize regularly, use gentle unscented products, avoid known triggers.",
    seeDoctor: "See a dermatologist if it's widespread, oozing, or not responding to basic care.",
  },
  "Exanthems and Drug Eruptions": {
    summary: "Widespread skin rashes, often triggered by viral infections or a reaction to a medication.",
    causes: "Viral illness or an immune reaction to a recently started drug.",
    severity: "Ranges from mild rash to a reaction that needs urgent attention — severity depends heavily on the underlying cause.",
    symptoms: "A widespread rash, sometimes with fever, that appeared after an illness or a new medication.",
    contagious: "Depends entirely on the underlying cause — a viral exanthem may be contagious, a drug reaction is not.",
    care: "Note any new medications started recently — that timeline matters a lot for diagnosis.",
    seeDoctor: "See a doctor, especially if it appeared after starting a new medication, or if you have fever or swelling.",
  },
  "Herpes HPV and other STDs Photos": {
    summary: "Skin manifestations of sexually transmitted viral infections.",
    causes: "Viral infection (HSV, HPV, and related viruses).",
    severity: "Varies by specific infection — generally manageable with proper care, but professional testing is needed to know for sure.",
    symptoms: "Sores, blisters, or wart-like bumps, often recurring.",
    contagious: "Yes, these are typically contagious through direct contact.",
    care: "Avoid direct contact with the affected area until evaluated.",
    seeDoctor: "See a doctor or clinic for proper testing and treatment — this category benefits from confidential, professional care.",
  },
  "Light Diseases and Disorders of Pigmentation": {
    summary: "Conditions affecting skin color — patches that are lighter or darker than surrounding skin.",
    causes: "Can involve sun exposure, inflammation, hormones, or autoimmune factors depending on the specific condition.",
    severity: "Usually not medically serious, mainly a cosmetic and diagnostic question.",
    symptoms: "Patches of skin lighter or darker than the surrounding area.",
    contagious: "No.",
    care: "Sun protection is usually recommended regardless of the specific cause.",
    seeDoctor: "See a dermatologist for an accurate diagnosis, since pigmentation changes have many different underlying causes.",
  },
  "Lupus and other Connective Tissue diseases": {
    summary: "Autoimmune conditions where the immune system affects skin and connective tissue.",
    causes: "Autoimmune — the body's immune system mistakenly targets its own tissue.",
    severity: "Can be serious — these are systemic autoimmune conditions that may affect more than just the skin.",
    symptoms: "Rashes (sometimes butterfly-shaped across the face), sun sensitivity, or persistent skin discoloration.",
    contagious: "No.",
    care: "Sun protection is often important, as UV exposure can trigger flares in some of these conditions.",
    seeDoctor: "See a doctor — these conditions often need bloodwork and specialist care beyond a skin exam alone.",
  },
  "Melanoma Skin Cancer Nevi and Moles": {
    summary: "A category spanning normal moles up to melanoma, the most serious form of skin cancer.",
    causes: "UV exposure and genetics are the main risk factors for malignant change.",
    severity: "Ranges from a completely harmless mole to a serious cancer — this is precisely why any new or changing mole deserves prompt evaluation.",
    symptoms: "A mole or spot that is asymmetric, has an irregular border, uneven color, is over 6mm, or has changed recently (the ABCDE signs).",
    contagious: "No.",
    care: "Track any mole using the ABCDE rule: Asymmetry, Border irregularity, Color variation, Diameter >6mm, Evolving over time.",
    seeDoctor: "See a dermatologist promptly for any mole that's new, changing, or matches the ABCDE warning signs — this is the category where early detection matters most.",
  },
  "Poison Ivy Photos and other Contact Dermatitis": {
    summary: "Skin irritation or allergic reaction from direct contact with an irritant or allergen.",
    causes: "Contact with plants (poison ivy/oak), chemicals, metals, or other irritants.",
    severity: "Usually mild and self-limited, resolving as the irritant clears the skin.",
    symptoms: "Red, itchy, sometimes blistering skin where contact occurred.",
    contagious: "No — but oils on skin/clothing can transfer to others until washed off.",
    care: "Wash the area and any exposed clothing promptly; avoid scratching.",
    seeDoctor: "See a doctor if the reaction is widespread, involves the face/eyes, or is severely blistering.",
  },
  "Psoriasis pictures Lichen Planus and related diseases": {
    summary: "Chronic autoimmune-related skin conditions causing scaly, raised, or discolored patches.",
    causes: "Immune system overactivity, often with a genetic component; can be triggered by stress, infection, or skin injury.",
    severity: "A chronic condition — severity ranges from a few small patches to widespread involvement.",
    symptoms: "Thick, scaly, or discolored patches, sometimes itchy or sore.",
    contagious: "No.",
    care: "Moisturizing and avoiding known flare triggers help many people.",
    seeDoctor: "See a dermatologist for an accurate diagnosis and to discuss treatment options — these conditions are chronic and manageable but not self-diagnosable with confidence.",
  },
  "Seborrheic Keratoses and other Benign Tumors": {
    summary: "Common, non-cancerous skin growths, often appearing with age.",
    causes: "Not fully understood; associated with aging and genetics.",
    severity: "Almost always harmless — mainly a cosmetic concern.",
    symptoms: "A raised, waxy, or 'stuck-on' looking growth, often brown or tan.",
    contagious: "No.",
    care: "Generally harmless and don't require treatment unless irritated or for cosmetic reasons.",
    seeDoctor: "See a dermatologist if a growth changes rapidly or looks different from typical benign growths — worth confirming it's not something else.",
  },
  "Systemic Disease": {
    summary: "Skin signs that can be a visible symptom of an underlying condition affecting the whole body.",
    causes: "Varies widely — the skin can reflect issues from diabetes, thyroid conditions, liver or kidney disease, and more.",
    severity: "Can range from minor to significant depending on the underlying systemic condition — the skin sign is a clue, not the full picture.",
    symptoms: "Skin changes (color, texture, or rashes) alongside other signs of a broader health condition.",
    contagious: "No.",
    care: "Not something to self-manage — this category is a signal to look at overall health, not just the skin.",
    seeDoctor: "See a doctor for a broader health evaluation, not just a dermatologist.",
  },
  "Tinea Ringworm Candidiasis and other Fungal Infections": {
    summary: "Fungal skin infections causing itchy, ring-shaped, or discolored patches.",
    causes: "Fungal overgrowth, often in warm, moist areas of skin.",
    severity: "Usually mild and very treatable, though it can spread if ignored.",
    symptoms: "An itchy, ring-shaped, or discolored patch, sometimes with a scaly border.",
    contagious: "Yes, ringworm-type infections can spread through direct or indirect contact.",
    care: "Keep the area clean and dry; over-the-counter antifungal creams often help mild cases.",
    seeDoctor: "See a doctor if it spreads, doesn't improve with over-the-counter treatment, or covers a large area.",
  },
  "Urticaria Hives": {
    summary: "Raised, itchy welts on the skin, usually from an allergic or immune reaction.",
    causes: "Allergens, medications, infections, stress, or sometimes an unidentified trigger.",
    severity: "Usually mild, but can be severe if it comes with swelling of the face or throat — that combination is an emergency.",
    symptoms: "Raised, itchy welts that can appear and move around the body.",
    contagious: "No.",
    care: "Antihistamines often help; try to identify and avoid the trigger.",
    seeDoctor: "Seek urgent care if hives come with swelling of the face/throat or difficulty breathing — that's a medical emergency.",
  },
  "Vascular Tumors": {
    summary: "Growths made up of blood vessels, ranging from harmless birthmarks to conditions needing monitoring.",
    causes: "Abnormal blood vessel growth; many are congenital (present from birth or early childhood).",
    severity: "Mostly harmless and monitored over time, though some types need evaluation.",
    symptoms: "A red, purple, or raised growth made up of blood vessels.",
    contagious: "No.",
    care: "Many are harmless and just monitored over time.",
    seeDoctor: "See a doctor if a vascular growth changes size, bleeds, or is cosmetically or functionally concerning.",
  },
  "Vasculitis Photos": {
    summary: "Inflammation of blood vessels that can show up as skin discoloration or rash.",
    causes: "Autoimmune processes, infections, or medication reactions.",
    severity: "Can be serious — inflammation of blood vessels sometimes affects internal organs, not just skin.",
    symptoms: "Purplish spots or patches, sometimes with pain, that don't fade when pressed.",
    contagious: "No.",
    care: "Not self-manageable — often a sign of a broader inflammatory process.",
    seeDoctor: "See a doctor promptly — vasculitis can involve internal organs beyond the skin and often needs bloodwork to diagnose properly.",
  },
  "Warts Molluscum and other Viral Infections": {
    summary: "Small, benign skin growths caused by viral infection.",
    causes: "Viral infection (HPV for warts, molluscum contagiosum virus for molluscum).",
    severity: "Generally harmless and often resolves on its own over time.",
    symptoms: "Small, firm, raised bumps, sometimes with a rough (wart) or smooth, dimpled (molluscum) surface.",
    contagious: "Yes, both spread through direct contact.",
    care: "Many resolve on their own over time; over-the-counter treatments exist for warts.",
    seeDoctor: "See a doctor if it spreads significantly, is painful, or doesn't resolve after several months.",
  },
};

// Very small keyword router for the Q&A panel — matches a free-text
// question to the closest info field. No external API, so it always
// works even with the backend offline.
export function answerQuestion(diseaseName, question) {
  const info = DISEASE_INFO[diseaseName];
  if (!info) {
    return "I don't have background info loaded for that category yet.";
  }
  const q = question.toLowerCase();

  if (/(contagious|spread|catch|pass.*on)/.test(q)) {
    return info.contagious;
  }
  if (/(severe|severity|serious|dangerous|bad|worry|worse|risk)/.test(q)) {
    return info.severity;
  }
  if (/(symptom|look like|appear|sign|feel like|what does)/.test(q)) {
    return info.symptoms;
  }
  if (/(cause|why|reason|trigger)/.test(q)) {
    return info.causes;
  }
  if (/(doctor|emergency|urgent|when.*see|hospital)/.test(q)) {
    return info.seeDoctor;
  }
  if (/(medicine|medication|drug|prescription|cure|remedy|treat|therapy|care|manage|help|do.*about|home)/.test(q)) {
    return info.care;
  }
  if (/(what is|what.*this|explain|about)/.test(q)) {
    return info.summary;
  }
  return (
    `${info.summary} You can also ask specifically about symptoms, severity, causes, ` +
    `whether it's contagious, treatment/care, or when to see a doctor.`
  );
}

export const SUGGESTED_QUESTIONS = [
  "What is this condition?",
  "What are the symptoms?",
  "Is it contagious?",
  "How severe is it?",
  "What causes it?",
  "When should I see a doctor?",
];
