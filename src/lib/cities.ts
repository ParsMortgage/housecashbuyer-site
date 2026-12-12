export type City = {
  slug: string;
  name: string;
  region: string;
  neighbourhoods: string[];
  blurb: string;
};

export const cities: City[] = [
  { slug: "toronto", name: "Toronto", region: "City of Toronto", neighbourhoods: ["Scarborough", "North York", "Etobicoke", "East York", "York", "Downtown"], blurb: "From semi-detached homes in the east end to bungalows in Scarborough and Etobicoke, we buy Toronto properties in any condition." },
  { slug: "mississauga", name: "Mississauga", region: "Peel Region", neighbourhoods: ["Port Credit", "Malton", "Cooksville", "Meadowvale", "Erin Mills", "Streetsville"], blurb: "Whether it is a townhouse in Meadowvale or a detached home in Cooksville, we make fast cash offers across Mississauga." },
  { slug: "brampton", name: "Brampton", region: "Peel Region", neighbourhoods: ["Bramalea", "Springdale", "Heart Lake", "Castlemore", "Mount Pleasant", "Downtown Brampton"], blurb: "We buy Brampton homes as-is, including properties with tenants, basement apartments or deferred maintenance." },
  { slug: "vaughan", name: "Vaughan", region: "York Region", neighbourhoods: ["Woodbridge", "Maple", "Thornhill", "Kleinburg", "Concord"], blurb: "Selling a home in Woodbridge, Maple or Thornhill? Skip the listing process and get a firm cash offer." },
  { slug: "markham", name: "Markham", region: "York Region", neighbourhoods: ["Unionville", "Cornell", "Milliken", "Markham Village", "Cathedraltown"], blurb: "We buy Markham houses, townhomes and condos for cash, with closings in as little as two weeks." },
  { slug: "richmond-hill", name: "Richmond Hill", region: "York Region", neighbourhoods: ["Oak Ridges", "Mill Pond", "Bayview Hill", "Elgin Mills", "Richvale"], blurb: "Need to sell in Richmond Hill without renovations or showings? We can help." },
  { slug: "oakville", name: "Oakville", region: "Halton Region", neighbourhoods: ["Bronte", "Glen Abbey", "River Oaks", "Kerr Village", "Old Oakville"], blurb: "We buy Oakville homes that need updating, from older bungalows to dated two-storeys." },
  { slug: "burlington", name: "Burlington", region: "Halton Region", neighbourhoods: ["Aldershot", "Brant Hills", "Headon Forest", "Tyandaga", "Orchard"], blurb: "Get a no-obligation cash offer for your Burlington property, in any condition." },
  { slug: "milton", name: "Milton", region: "Halton Region", neighbourhoods: ["Old Milton", "Dempsey", "Hawthorne Village", "Beaty", "Willmott"], blurb: "Relocating or facing a tight timeline in Milton? We close when you are ready." },
  { slug: "pickering", name: "Pickering", region: "Durham Region", neighbourhoods: ["Bay Ridges", "Amberlea", "Liverpool", "Duffin Heights", "Rosebank"], blurb: "We buy Pickering homes for cash, with no repairs or agent commissions." },
  { slug: "ajax", name: "Ajax", region: "Durham Region", neighbourhoods: ["South Ajax", "Central Ajax", "Northeast Ajax", "Pickering Village"], blurb: "Sell your Ajax house as-is and pick your own closing date." },
  { slug: "whitby", name: "Whitby", region: "Durham Region", neighbourhoods: ["Brooklin", "Port Whitby", "Williamsburg", "Blue Grass Meadows"], blurb: "From Brooklin to Port Whitby, we make fair, fast cash offers." },
  { slug: "oshawa", name: "Oshawa", region: "Durham Region", neighbourhoods: ["Downtown Oshawa", "Northglen", "Lakeview", "Eastdale", "Windfields"], blurb: "We buy Oshawa houses that need work, inherited homes and rental properties." },
  { slug: "newmarket", name: "Newmarket", region: "York Region", neighbourhoods: ["Glenway", "Stonehaven", "Summerhill", "Woodland Hill"], blurb: "Sell your Newmarket home quickly without the stress of a traditional listing." },
  { slug: "hamilton", name: "Hamilton", region: "Hamilton", neighbourhoods: ["Stoney Creek", "Ancaster", "Dundas", "Hamilton Mountain", "Waterdown"], blurb: "We buy Hamilton properties in any condition, from century homes to post-war bungalows." },
  { slug: "barrie", name: "Barrie", region: "Simcoe County", neighbourhoods: ["Allandale", "Painswick", "Ardagh", "Holly", "East End"], blurb: "Selling a house in Barrie? Get a firm cash offer and close on your schedule." },
  { slug: "kitchener-waterloo", name: "Kitchener-Waterloo", region: "Waterloo Region", neighbourhoods: ["Downtown Kitchener", "Uptown Waterloo", "Doon", "Stanley Park", "Laurelwood"], blurb: "We buy houses for cash across Kitchener, Waterloo and Cambridge." },
  { slug: "st-catharines", name: "St. Catharines", region: "Niagara Region", neighbourhoods: ["Port Dalhousie", "Merritton", "Western Hill", "Grantham"], blurb: "Get a fast, fair cash offer on your St. Catharines or Niagara home." },
];

export const getCity = (slug: string) => cities.find((c) => c.slug === slug);
