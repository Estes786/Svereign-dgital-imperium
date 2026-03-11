/**
 * SCOUT AGENT - The Hunter
 * Searches Google Maps via SerpAPI, then scores leads using Groq AI
 */

interface BusinessLead {
  business_name: string;
  address: string;
  phone: string;
  rating: number;
  reviews: number;
  website: string | null;
  maps_url: string;
  category: string;
  area: string;
  ai_score: number;
  digital_gap_score: number;
  digital_gap_analysis: string;
  recommended_approach: string;
  status: string;
}

interface Env {
  SERPAPI_KEY?: string;
  GROQ_API_KEY?: string;
}

// Agent status tracking
let scoutStatus: 'idle' | 'hunting' | 'scoring' = 'idle';

export function getScoutStatus(): string {
  return scoutStatus;
}

/**
 * Search businesses on Google Maps via SerpAPI
 */
export async function searchBusinesses(
  area: string, 
  category: string, 
  limit: number = 10, 
  apiKey?: string
): Promise<any[]> {
  if (!apiKey) {
    // Return demo data if no API key
    return generateDemoLeads(area, category, limit);
  }

  scoutStatus = 'hunting';
  
  try {
    const query = `${category} ${area}`;
    const url = `https://serpapi.com/search.json?engine=google_maps&q=${encodeURIComponent(query)}&api_key=${apiKey}&num=${limit}`;
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`SerpAPI error: ${response.status}`);
    }
    
    const data: any = await response.json();
    const results = data.local_results || [];
    
    return results.map((r: any) => ({
      business_name: r.title || 'Unknown',
      address: r.address || '',
      phone: r.phone || '',
      rating: r.rating || 0,
      reviews: r.reviews || 0,
      website: r.website || null,
      maps_url: r.link || r.place_id_link || '',
      category: category,
      area: area,
      thumbnail: r.thumbnail || null
    }));
  } catch (error) {
    console.error('SerpAPI search error:', error);
    return generateDemoLeads(area, category, limit);
  } finally {
    scoutStatus = 'idle';
  }
}

/**
 * Score a business lead with AI using Groq
 */
export async function scoreLeadWithAI(
  business: any, 
  groqApiKey?: string
): Promise<{ ai_score: number; digital_gap_score: number; digital_gap_analysis: string; recommended_approach: string }> {
  if (!groqApiKey) {
    // Return simulated score
    const baseScore = business.website ? 30 : 70;
    const ratingBonus = (business.rating || 3) * 5;
    const reviewBonus = Math.min((business.reviews || 0) / 10, 15);
    const score = Math.min(Math.round(baseScore + ratingBonus + reviewBonus + Math.random() * 10), 99);
    
    return {
      ai_score: score,
      digital_gap_score: business.website ? Math.round(30 + Math.random() * 20) : Math.round(70 + Math.random() * 20),
      digital_gap_analysis: business.website 
        ? 'Business has a website but may lack booking system, mobile optimization, or SEO.'
        : 'No website detected. High opportunity for digital transformation services.',
      recommended_approach: business.website
        ? 'Offer website upgrade + booking system + SEO optimization package.'
        : 'Offer complete digital presence: modern website + booking + Google Business optimization.'
    };
  }

  scoutStatus = 'scoring';
  
  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${groqApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: `You are a digital marketing analyst for the Sovereign Predator Suite. Analyze businesses for digital gaps and score them as potential clients. Return JSON only with this format:
{
  "ai_score": <0-100, higher = better lead>,
  "digital_gap_score": <0-100, higher = more digital gaps>,
  "digital_gap_analysis": "<brief analysis>",
  "recommended_approach": "<sales approach>"
}`
          },
          {
            role: 'user',
            content: `Analyze this business as a potential client for web development services:
Name: ${business.business_name || business.name}
Category: ${business.category}
Area: ${business.area}
Rating: ${business.rating}/5 (${business.reviews} reviews)
Has Website: ${business.website ? 'Yes - ' + business.website : 'No'}
Phone: ${business.phone ? 'Available' : 'Not available'}`
          }
        ],
        temperature: 0.3,
        max_tokens: 500
      })
    });

    if (!response.ok) throw new Error(`Groq API error: ${response.status}`);
    
    const result: any = await response.json();
    const content = result.choices?.[0]?.message?.content || '';
    
    // Parse JSON from response
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return {
        ai_score: Math.min(Math.max(parsed.ai_score || 50, 0), 100),
        digital_gap_score: Math.min(Math.max(parsed.digital_gap_score || 50, 0), 100),
        digital_gap_analysis: parsed.digital_gap_analysis || 'Analysis unavailable',
        recommended_approach: parsed.recommended_approach || 'Standard approach'
      };
    }
    
    throw new Error('Could not parse AI response');
  } catch (error) {
    console.error('Groq scoring error:', error);
    // Fallback scoring
    const score = business.website ? 40 : 75;
    return {
      ai_score: score,
      digital_gap_score: business.website ? 35 : 80,
      digital_gap_analysis: 'AI scoring unavailable - using heuristic scoring.',
      recommended_approach: 'Standard digital transformation package.'
    };
  } finally {
    scoutStatus = 'idle';
  }
}

/**
 * Full scout workflow: search + score
 */
export async function scoutWorkflow(
  area: string, 
  category: string, 
  limit: number = 10,
  env: Env = {}
): Promise<BusinessLead[]> {
  // Search businesses
  const businesses = await searchBusinesses(area, category, limit, env.SERPAPI_KEY);
  
  // Score each lead
  const scoredLeads: BusinessLead[] = [];
  
  for (const biz of businesses) {
    const score = await scoreLeadWithAI(biz, env.GROQ_API_KEY);
    
    scoredLeads.push({
      business_name: biz.business_name || biz.name,
      address: biz.address || '',
      phone: biz.phone || '',
      rating: biz.rating || 0,
      reviews: biz.reviews || 0,
      website: biz.website || null,
      maps_url: biz.maps_url || '',
      category: category,
      area: area,
      status: score.ai_score >= 80 ? 'hot' : score.ai_score >= 50 ? 'warm' : 'cold',
      ...score
    });
  }
  
  // Sort by AI score (highest first)
  scoredLeads.sort((a, b) => b.ai_score - a.ai_score);
  
  return scoredLeads;
}

/**
 * Generate demo leads for testing (when no API key available)
 */
function generateDemoLeads(area: string, category: string, limit: number): any[] {
  const businesses: Record<string, string[]> = {
    barber: ['King Barber', 'Royal Cut', 'Gentleman Grooming', 'The Blade Studio', 'Sharp Edge Barber', 'Premium Cuts', 'Classic Barber', 'Urban Fade', 'Master Barber', 'Style Lab'],
    cafe: ['Kopi Kenangan', 'Brew House', 'The Coffee Lab', 'Morning Glory Cafe', 'Bean & Brew', 'Latte Art Studio', 'Java Junction', 'Espresso Bar', 'Daily Grind', 'Sunrise Cafe'],
    salon: ['Beauty Palace', 'Glow Up Salon', 'Hair Studio 99', 'Glamour Touch', 'Style Station', 'Pretty Please', 'The Hair Lab', 'Crown Salon', 'Bella Beauty', 'Fresh Look'],
    restaurant: ['Warung Nusantara', 'Sedap Rasa', 'Dapur Mama', 'Rasa Authentic', 'Foodie Corner', 'Taste of Jakarta', 'Spice Garden', 'Makan Enak', 'Bumbu Kitchen', 'Sajian Lezat'],
    gym: ['Power Gym', 'Fit Factory', 'Iron Paradise', 'Muscle Lab', 'SweatBox', 'Peak Fitness', 'Strong Life', 'Body Works', 'Flex Zone', 'FitPro Studio'],
    default: ['Bisnis Jaya', 'Usaha Mandiri', 'Karya Baru', 'Sukses Abadi', 'Maju Terus', 'Prima Jasa', 'Berkah Usaha', 'Mantap Jaya', 'Makmur Sentosa', 'Setia Usaha']
  };
  
  const streets = ['Jl. Sudirman', 'Jl. Gatot Subroto', 'Jl. Kemang Raya', 'Jl. Blok M', 'Jl. Tendean', 'Jl. Fatmawati', 'Jl. Panglima Polim', 'Jl. Wolter Monginsidi', 'Jl. Senopati', 'Jl. Gunawarman'];
  
  const names = businesses[category] || businesses.default;
  
  return names.slice(0, limit).map((name, i) => ({
    business_name: name,
    address: `${streets[i % streets.length]} No. ${10 + i * 5}, ${area}`,
    phone: `+6281${String(Math.floor(Math.random() * 900000000 + 100000000))}`,
    rating: parseFloat((3.5 + Math.random() * 1.5).toFixed(1)),
    reviews: Math.floor(Math.random() * 200) + 10,
    website: Math.random() > 0.6 ? `https://${name.toLowerCase().replace(/\s+/g, '')}.com` : null,
    maps_url: `https://maps.google.com/?q=${encodeURIComponent(name + ' ' + area)}`,
    category: category,
    area: area
  }));
}
