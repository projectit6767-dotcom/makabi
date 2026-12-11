"""Static sample travel catalog matching the VELLIONA web platform portfolio."""

from bot.models import (
    ContactInfo,
    Destination,
    Hotel,
    Restaurant,
    RoomOption,
    TravelExperience,
)

SAMPLE_DESTINATIONS: tuple[Destination, ...] = (
    Destination(
        slug="amalfi-coast-italy",
        name="Amalfi Coast & Ravello",
        country="Italy",
        region="Mediterranean Europe",
        category="Beach",
        tagline="Sunlit limestone cliffs, historic villas, and calm Tyrrhenian horizons.",
        summary=(
            "From the quiet hilltop gardens of Ravello to private morning boat crossings "
            "along Positano's coves, the Amalfi Coast remains an enduring European sanctuary."
        ),
        best_season="May - June & September - October",
        highlights=(
            "Private wooden boat charter along the Salerno Gulf",
            "Villa gardens & architectural recitals in Ravello",
            "Terraced coastal gastronomy at twilight",
        ),
    ),
    Destination(
        slug="kyoto-japan",
        name="Kyoto",
        country="Japan",
        region="East Asia",
        category="Cultural",
        tagline="Quiet timber pavilions, seasonal rituals, and contemplative gardens.",
        summary=(
            "Japan's former imperial capital balances centuries-old temple craft with "
            "contemporary minimalist hospitality and refined seasonal cuisine."
        ),
        best_season="March - May & October - November",
        highlights=(
            "Early-access private garden visits",
            "Craft workshops in Nishijin silk & ceramics",
            "Seasonal multi-course kaiseki reservations",
        ),
    ),
    Destination(
        slug="engadin-st-moritz",
        name="Engadin & St. Moritz",
        country="Switzerland",
        region="Alpine Europe",
        category="Luxury Escapes",
        tagline="High-altitude clarity, glacial lakes, and architectural alpine sanctuaries.",
        summary=(
            "Bathed in crisp mountain light across all four seasons, the Upper Engadin "
            "valley pairs sporting heritage with serene spa retreats."
        ),
        best_season="December - March & July - September",
        highlights=(
            "Panoramic Bernina scenic rail arrangements",
            "Private mountain guide & ski instruction",
            "Thermal wellness & alpine fine dining",
        ),
    ),
    Destination(
        slug="paris-france",
        name="Paris",
        country="France",
        region="Western Europe",
        category="Popular",
        tagline="Classical avenues, private art salons, and timeless evening gastronomy.",
        summary=(
            "A city of enduring architectural grace where discreet courtyard hotels and "
            "celebrated dining rooms anchor international journeys."
        ),
        best_season="April - June & September - November",
        highlights=(
            "Private after-hours gallery & museum access",
            "Chauffeured Paris city & Versailles itineraries",
            "Curated Right and Left Bank dining requests",
        ),
    ),
    Destination(
        slug="samarkand-uzbekistan",
        name="Samarkand & Silk Road",
        country="Uzbekistan",
        region="Central Asia",
        category="Nature & Adventure",
        tagline="Azure tilework, astronomical heritage, and warm Central Asian hospitality.",
        summary=(
            "At the crossroads of Silk Road history, Samarkand and Bukhara offer monumental "
            "architecture, artisan workshops, and mountain excursions."
        ),
        best_season="April - May & September - October",
        highlights=(
            "Private historian-led tours of Registan & Shah-i-Zinda",
            "High-speed rail transfers between Tashkent, Samarkand & Bukhara",
            "Artisan paper-making and silk weaving visits",
        ),
    ),
)

SAMPLE_HOTELS: tuple[Hotel, ...] = (
    Hotel(
        slug="palazzo-mare-ravello",
        name="Palazzo del Mare Sanctuary",
        city="Ravello",
        country="Italy",
        region="Mediterranean Europe",
        category="Coastal Resort",
        rating=4.9,
        base_price_usd=780,
        short_description=(
            "Limestone clifftop suites suspended above the Tyrrhenian horizon with private sea terraces."
        ),
        description=(
            "Set along a quiet limestone promontory overlooking the Amalfi coastline, this sample "
            "sanctuary pairs serene architectural proportions with terraced olive gardens and saltwater infinity decks."
        ),
        amenities=("Infinity Terrace Pool", "Private Airport Transfer", "Sea View Dining", "Thermal Spa"),
        room_types=(
            RoomOption("Terrace Limestone Suite", 58, 2, 780, "King Bed"),
            RoomOption("Horizon Cliffside Residence", 96, 4, 1240, "2 King Suites"),
        ),
    ),
    Hotel(
        slug="engadin-alpine-haus",
        name="Engadin Alpine Haus",
        city="St. Moritz",
        country="Switzerland",
        region="Alpine Europe",
        category="Boutique Sanctuary",
        rating=4.8,
        base_price_usd=890,
        short_description="Minimalist timber and travertine suites framing panoramic Engadin valley peaks.",
        description=(
            "Designed around warm oak joinery, travertine fireplaces, and floor-to-ceiling alpine glazing "
            "for winter stillness and summer high-altitude trails."
        ),
        amenities=("Ski Concierge", "Stone Hearth Lounge", "Alpine Thermal Bath", "Chauffeur Arrival"),
        room_types=(
            RoomOption("Valley Glass Junior Suite", 52, 2, 890, "King Bed"),
            RoomOption("Travertine Summit Suite", 84, 3, 1380, "King + Daybed"),
        ),
    ),
    Hotel(
        slug="higashiyama-water-pavilion",
        name="Higashiyama Water Pavilion",
        city="Kyoto",
        country="Japan",
        region="East Asia",
        category="Boutique Sanctuary",
        rating=4.9,
        base_price_usd=720,
        short_description="Charred cedar architecture beside quiet moss courtyards and still reflection ponds.",
        description=(
            "Located near Kyoto's historic temple quarter, merging traditional Japanese timber craftsmanship "
            "with calm contemporary proportions and seasonal kaiseki hospitality."
        ),
        amenities=("Private Moss Garden", "Tea Ceremony Lounge", "Hinoki Bathing", "Cultural Concierge"),
        room_types=(
            RoomOption("Garden Reflection Pavilion", 62, 2, 720, "King or Twin"),
            RoomOption("Cedar Courtyard Residence", 110, 4, 1420, "2 Bedrooms"),
        ),
    ),
    Hotel(
        slug="maison-saint-honore-paris",
        name="Maison Saint-Honoré",
        city="Paris",
        country="France",
        region="Western Europe",
        category="Urban Flagship",
        rating=4.8,
        base_price_usd=840,
        short_description="Haussmannian limestone flagship steps from classical galleries and evening salons.",
        description=(
            "An illustrative Parisian townhome featuring tall French windows, quiet inner courtyards, "
            "and discreet private arrival services for business and leisure travelers."
        ),
        amenities=("Courtyard Arrival", "Private Salon", "24-Hour Concierge", "Fine Dining Access"),
        room_types=(
            RoomOption("Deluxe Courtyard Room", 44, 2, 840, "King Bed"),
            RoomOption("Balcony Ambassador Suite", 78, 3, 1550, "King Bed"),
        ),
    ),
    Hotel(
        slug="silk-road-palace-samarkand",
        name="Registan Heritage Residence",
        city="Samarkand",
        country="Uzbekistan",
        region="Central Asia",
        category="Luxury Palace",
        rating=4.7,
        base_price_usd=390,
        short_description="Quiet Silk Road courtyard hospitality inspired by Samarkand astronomical heritage.",
        description=(
            "A representative Central Asian heritage property celebrating carved stone, serene inner "
            "gardens, and curated cultural access along the historic Silk Road."
        ),
        amenities=("Heritage Courtyard", "Silk Road Private Guide", "Airport Chauffeur", "Tea Conservatory"),
        room_types=(
            RoomOption("Observatory Garden Suite", 50, 2, 390, "King Bed"),
            RoomOption("Timurid Courtyard Villa", 92, 4, 680, "2 King Beds"),
        ),
    ),
    Hotel(
        slug="gulf-horizon-palace-dubai",
        name="Gulf Horizon Palace",
        city="Dubai",
        country="United Arab Emirates",
        region="Middle East",
        category="Luxury Palace",
        rating=4.9,
        base_price_usd=690,
        short_description="Private shoreline suites with shaded colonnades and executive aviation transfers.",
        description=(
            "An illustrative coastal palace designed for international executives and families seeking "
            "serene beachfront privacy and multilingual hospitality."
        ),
        amenities=("Private Shoreline", "VIP Terminal Meet & Greet", "Executive Lounge", "Family Villas"),
        room_types=(
            RoomOption("Colonnade Sea Suite", 68, 2, 690, "King Bed"),
            RoomOption("Royal Gulf Pavilion", 140, 4, 1850, "2 Bedrooms"),
        ),
    ),
)

SAMPLE_RESTAURANTS: tuple[Restaurant, ...] = (
    Restaurant(
        slug="latelier-de-la-seine",
        name="L'Atelier de la Seine",
        city="Paris",
        country="France",
        cuisine="Contemporary French",
        price_tier="$$$$",
        average_price_usd=210,
        rating=4.9,
        atmosphere="Candlelit arched salon with classical Parisian proportions",
        short_description="Seasonal tasting menus anchored in Atlantic seafood, heritage produce, and rare cellars.",
        description=(
            "An illustrative Parisian dining room combining deep navy banquettes, crisp ivory linen, "
            "and attentive sommelier service across seven-course evening tastings."
        ),
        seating_options=("Main Salon Window Table", "Private Sommelier Alcove", "Chef Tasting Counter"),
    ),
    Restaurant(
        slug="kamo-river-kaiseki",
        name="Kamo River Kaiseki",
        city="Kyoto",
        country="Japan",
        cuisine="Modern Kaiseki",
        price_tier="$$$$",
        average_price_usd=185,
        rating=4.9,
        atmosphere="Intimate hinoki counter overlooking a tranquil water courtyard",
        short_description="Multi-course seasonal Kyoto gastronomy guided by micro-seasons and ceramic artistry.",
        description=(
            "Sample culinary residence offering measured, quiet hospitality with locally foraged "
            "mountain botanicals and line-caught coastal fish."
        ),
        seating_options=("Hinoki Counter (8 seats)", "Private Garden Tatami Room"),
    ),
    Restaurant(
        slug="terrazza-limonaia-ravello",
        name="Terrazza Limonaia",
        city="Ravello",
        country="Italy",
        cuisine="Coastal Italian",
        price_tier="$$$",
        average_price_usd=135,
        rating=4.8,
        atmosphere="Open-air stone belvedere above Mediterranean waters",
        short_description="Hand-rolled pasta, coastal catch, and Campanian vintages beneath evening pergolas.",
        description=(
            "Illustrative cliffside terrace dining celebrating Campania's citrus groves, artisanal "
            "olive oils, and unhurried twilight service."
        ),
        seating_options=("Cliffside Pergola Terrace", "Stone Vault Dining Room"),
    ),
    Restaurant(
        slug="caravanserai-table-tashkent",
        name="The Silk Table Tashkent",
        city="Tashkent",
        country="Uzbekistan",
        cuisine="Refined Central Asian",
        price_tier="$$",
        average_price_usd=75,
        rating=4.7,
        atmosphere="Warm architectural dining room with contemporary Silk Road craft",
        short_description="Elevated Uzbek culinary heritage, hearth-baked breads, and orchard infusions.",
        description=(
            "Sample flagship dining experience presenting contemporary interpretations of regional "
            "Central Asian dishes in a quiet international setting."
        ),
        seating_options=("Main Architectural Hall", "Private Courtyard Table"),
    ),
    Restaurant(
        slug="diwan-al-bahr-dubai",
        name="Diwan Al-Bahr",
        city="Dubai",
        country="United Arab Emirates",
        cuisine="Levantine & Coastal",
        price_tier="$$$",
        average_price_usd=150,
        rating=4.8,
        atmosphere="Refined waterfront pavilion with evening sea breeze",
        short_description="Wood-fired Arabian Gulf seafood, saffron infusions, and private majlis seating.",
        description=(
            "Illustrative waterfront restaurant designed for executive dinners and celebratory "
            "evenings along the Arabian Gulf."
        ),
        seating_options=("Waterfront Terrace", "Private Majlis Salon"),
    ),
)

SAMPLE_EXPERIENCES: tuple[TravelExperience, ...] = (
    TravelExperience(
        slug="airport-transfers",
        title="Airport Transfers & VIP Arrivals",
        category="Aviation & Arrival",
        starting_estimate_usd=180,
        summary="Seamless terminal meet-and-greet, luggage coordination, and direct hotel dispatch.",
        description=(
            "Coordinated arrival assistance across international hubs so travelers transition calmly "
            "from aircraft gate to private vehicle without waiting."
        ),
        highlights=(
            "Flight monitoring & schedule adjustment",
            "Multilingual meet-and-greet host",
            "Executive sedan or MPV fleet",
        ),
    ),
    TravelExperience(
        slug="private-transportation",
        title="Private Chauffeur & Intercity Mobility",
        category="Ground Mobility",
        starting_estimate_usd=320,
        summary="Dedicated vehicles and professional chauffeurs by the hour, day, or intercity route.",
        description=(
            "Discreet point-to-point and full-day ground transport tailored for executive schedules, "
            "coastal drives, and alpine transfers."
        ),
        highlights=(
            "Late-model luxury fleet",
            "Cross-border & alpine route expertise",
            "Flexible daily standby",
        ),
    ),
    TravelExperience(
        slug="guided-tours",
        title="Private Guided Tours",
        category="Expert Curation",
        starting_estimate_usd=260,
        summary="Architectural walks, museum specialists, and private local historians.",
        description=(
            "Explore cities beyond standard routes alongside vetted historians, art curators, "
            "and regional specialists in your preferred language."
        ),
        highlights=(
            "Multilingual guide matching",
            "Timed architectural & gallery entries",
            "Custom pacing for solo or family travel",
        ),
    ),
    TravelExperience(
        slug="cultural-experiences",
        title="Cultural & Culinary Immersion",
        category="Cultural Access",
        starting_estimate_usd=290,
        summary="Private ateliers, tea ceremonies, cellar tastings, and artisan studios.",
        description=(
            "Meaningful encounters with local craftspeople, musicians, and culinary masters "
            "arranged respectfully on request."
        ),
        highlights=(
            "Private studio & cellar visits",
            "Regional culinary masterclasses",
            "Small-group exclusivity",
        ),
    ),
    TravelExperience(
        slug="special-occasions",
        title="Special Occasions & Celebrations",
        category="Private Milestones",
        starting_estimate_usd=550,
        summary="Milestone dinners, private terrace buyouts, and anniversary travel staging.",
        description=(
            "Thoughtful coordination for anniversaries, executive retreats, and family gatherings "
            "across international destinations."
        ),
        highlights=(
            "Private dining room curation",
            "Floral & bespoke hospitality touches",
            "Dedicated coordination contact",
        ),
    ),
    TravelExperience(
        slug="personalized-planning",
        title="Personalized Multi-City Travel Planning",
        category="Bespoke Itineraries",
        starting_estimate_usd=450,
        summary="End-to-end itinerary design uniting stays, dining, transfers, and pacing.",
        description=(
            "Comprehensive multi-destination itinerary architecture crafted around your preferred "
            "season, travel rhythm, and party size."
        ),
        highlights=(
            "Multi-country routing design",
            "Aligned hotel & dining cadence",
            "Unified request dossier",
        ),
    ),
)


def default_contact_info(website_url: str) -> ContactInfo:
    return ContactInfo(
        concierge_email="concierge@velliona.com",
        support_email="support@velliona.com",
        partners_email="partners@velliona.com",
        website_url=website_url,
        note=(
            "VELLIONA is currently presenting curated sample listings. "
            "Contact our desk via email or visit the official website for travel inquiries."
        ),
    )
