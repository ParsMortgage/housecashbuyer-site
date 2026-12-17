export type City = {
  slug: string;
  name: string;
  region: string;
  neighbourhoods: string[];
  blurb: string;
  /** [lat, lng] for the areas map */
  ll: [number, number];
  /** key in market-data.json when it differs from the slug */
  market?: string;
};

export const cities: City[] = [
  { slug: "toronto", ll: [43.6532, -79.3832], name: "Toronto", region: "City of Toronto", neighbourhoods: ["Scarborough", "North York", "Etobicoke", "East York", "York", "Downtown"], blurb: "From semi-detached homes in the east end to bungalows in Scarborough and Etobicoke, we buy Toronto properties in any condition." },
  { slug: "mississauga", ll: [43.589, -79.6441], name: "Mississauga", region: "Peel Region", neighbourhoods: ["Port Credit", "Malton", "Cooksville", "Meadowvale", "Erin Mills", "Streetsville"], blurb: "Whether it is a townhouse in Meadowvale or a detached home in Cooksville, we make fast cash offers across Mississauga." },
  { slug: "brampton", ll: [43.7315, -79.7624], name: "Brampton", region: "Peel Region", neighbourhoods: ["Bramalea", "Springdale", "Heart Lake", "Castlemore", "Mount Pleasant", "Downtown Brampton"], blurb: "We buy Brampton homes as-is, including properties with tenants, basement apartments or deferred maintenance." },
  { slug: "vaughan", ll: [43.8361, -79.4985], name: "Vaughan", region: "York Region", neighbourhoods: ["Woodbridge", "Maple", "Thornhill", "Kleinburg", "Concord"], blurb: "Selling a home in Woodbridge, Maple or Thornhill? Skip the listing process and get a firm cash offer." },
  { slug: "markham", ll: [43.8561, -79.337], name: "Markham", region: "York Region", neighbourhoods: ["Unionville", "Cornell", "Milliken", "Markham Village", "Cathedraltown"], blurb: "We buy Markham houses, townhomes and condos for cash, with closings in as little as two weeks." },
  { slug: "richmond-hill", ll: [43.8828, -79.4403], name: "Richmond Hill", region: "York Region", neighbourhoods: ["Oak Ridges", "Mill Pond", "Bayview Hill", "Elgin Mills", "Richvale"], blurb: "Need to sell in Richmond Hill without renovations or showings? We can help." },
  { slug: "oakville", ll: [43.4675, -79.6877], name: "Oakville", region: "Halton Region", neighbourhoods: ["Bronte", "Glen Abbey", "River Oaks", "Kerr Village", "Old Oakville"], blurb: "We buy Oakville homes that need updating, from older bungalows to dated two-storeys." },
  { slug: "burlington", ll: [43.3255, -79.799], name: "Burlington", region: "Halton Region", neighbourhoods: ["Aldershot", "Brant Hills", "Headon Forest", "Tyandaga", "Orchard"], blurb: "Get a no-obligation cash offer for your Burlington property, in any condition." },
  { slug: "milton", ll: [43.5183, -79.8774], name: "Milton", region: "Halton Region", neighbourhoods: ["Old Milton", "Dempsey", "Hawthorne Village", "Beaty", "Willmott"], blurb: "Relocating or facing a tight timeline in Milton? We close when you are ready." },
  { slug: "pickering", ll: [43.8384, -79.0868], name: "Pickering", region: "Durham Region", neighbourhoods: ["Bay Ridges", "Amberlea", "Liverpool", "Duffin Heights", "Rosebank"], blurb: "We buy Pickering homes for cash, with no repairs or agent commissions." },
  { slug: "ajax", ll: [43.8509, -79.0204], name: "Ajax", region: "Durham Region", neighbourhoods: ["South Ajax", "Central Ajax", "Northeast Ajax", "Pickering Village"], blurb: "Sell your Ajax house as-is and pick your own closing date." },
  { slug: "whitby", ll: [43.8975, -78.9429], name: "Whitby", region: "Durham Region", neighbourhoods: ["Brooklin", "Port Whitby", "Williamsburg", "Blue Grass Meadows"], blurb: "From Brooklin to Port Whitby, we make fair, fast cash offers." },
  { slug: "oshawa", ll: [43.8971, -78.8658], name: "Oshawa", region: "Durham Region", neighbourhoods: ["Downtown Oshawa", "Northglen", "Lakeview", "Eastdale", "Windfields"], blurb: "We buy Oshawa houses that need work, inherited homes and rental properties." },
  { slug: "newmarket", ll: [44.0592, -79.4613], name: "Newmarket", region: "York Region", neighbourhoods: ["Glenway", "Stonehaven", "Summerhill", "Woodland Hill"], blurb: "Sell your Newmarket home quickly without the stress of a traditional listing." },
  { slug: "hamilton", ll: [43.2557, -79.8711], name: "Hamilton", region: "Hamilton", neighbourhoods: ["Stoney Creek", "Ancaster", "Dundas", "Hamilton Mountain", "Waterdown"], blurb: "We buy Hamilton properties in any condition, from century homes to post-war bungalows." },
  { slug: "barrie", ll: [44.3894, -79.6903], name: "Barrie", region: "Simcoe County", neighbourhoods: ["Allandale", "Painswick", "Ardagh", "Holly", "East End"], blurb: "Selling a house in Barrie? Get a firm cash offer and close on your schedule." },
  { slug: "kitchener-waterloo", ll: [43.4516, -80.4925], market: "kitchener", name: "Kitchener-Waterloo", region: "Waterloo Region", neighbourhoods: ["Downtown Kitchener", "Uptown Waterloo", "Doon", "Stanley Park", "Laurelwood"], blurb: "We buy houses for cash across Kitchener, Waterloo and Cambridge." },
  { slug: "st-catharines", ll: [43.1594, -79.2469], market: "grimsby", name: "St. Catharines", region: "Niagara Region", neighbourhoods: ["Port Dalhousie", "Merritton", "Western Hill", "Grantham"], blurb: "Get a fast, fair cash offer on your St. Catharines or Niagara home." },
];

export const getCity = (slug: string) => cities.find((c) => c.slug === slug);
