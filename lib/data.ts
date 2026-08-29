export interface Company {
  id: number;
  name: string;
  slug: string;
  description: string;
  category: string;
  location: string;
  stage: string;
  score: number;
  founded: number;
  employees: string;
  website: string;
  innovation: number;
  momentum: number;
  enterprise: number;
  products: string[];
}

export const companies: Company[] = [
  {
    id: 1,
    name: "OpenAI",
    slug: "openai",
    description:
      "OpenAI is an artificial intelligence research and deployment company focused on building safe and useful AI systems.",
    category: "AI Research & Generative AI",
    location: "San Francisco, USA",
    stage: "Growth",
    score: 98,
    founded: 2015,
    employees: "1,000+",
    website: "https://openai.com",
    innovation: 99,
    momentum: 98,
    enterprise: 96,
    products: [
      "ChatGPT",
      "GPT Models",
      "API Platform",
      "Sora",
    ],
  },

  {
    id: 2,
    name: "Anthropic",
    slug: "anthropic",
    description:
      "Anthropic is an AI safety and research company developing reliable, interpretable and steerable artificial intelligence systems.",
    category: "AI Research & Safety",
    location: "San Francisco, USA",
    stage: "Growth",
    score: 96,
    founded: 2021,
    employees: "1,000+",
    website: "https://www.anthropic.com",
    innovation: 97,
    momentum: 96,
    enterprise: 95,
    products: [
      "Claude",
      "Claude API",
      "Claude Code",
      "Constitutional AI",
    ],
  },

  {
    id: 3,
    name: "NVIDIA",
    slug: "nvidia",
    description:
      "NVIDIA builds accelerated computing platforms and hardware that power modern artificial intelligence, data centers and machine learning workloads.",
    category: "AI Infrastructure",
    location: "Santa Clara, USA",
    stage: "Public",
    score: 97,
    founded: 1993,
    employees: "30,000+",
    website: "https://www.nvidia.com",
    innovation: 98,
    momentum: 99,
    enterprise: 99,
    products: [
      "CUDA",
      "NVIDIA GPUs",
      "DGX Systems",
      "NVIDIA AI Enterprise",
    ],
  },

  {
    id: 4,
    name: "Google DeepMind",
    slug: "google-deepmind",
    description:
      "Google DeepMind combines advanced AI research with Google's computing infrastructure to solve complex scientific and real-world problems.",
    category: "AI Research",
    location: "London, UK",
    stage: "Established",
    score: 95,
    founded: 2010,
    employees: "5,000+",
    website: "https://deepmind.google",
    innovation: 99,
    momentum: 94,
    enterprise: 98,
    products: [
      "Gemini",
      "AlphaFold",
      "AlphaZero",
      "Gemma",
    ],
  },

  {
    id: 5,
    name: "Meta AI",
    slug: "meta-ai",
    description:
      "Meta AI develops artificial intelligence models, research systems and open-source technologies across language, vision and multimodal AI.",
    category: "AI Research & Platforms",
    location: "Menlo Park, USA",
    stage: "Established",
    score: 94,
    founded: 2013,
    employees: "10,000+",
    website: "https://ai.meta.com",
    innovation: 95,
    momentum: 94,
    enterprise: 97,
    products: [
      "Llama",
      "Meta AI",
      "SAM",
      "FAIR Research",
    ],
  },

  {
    id: 6,
    name: "Mistral AI",
    slug: "mistral-ai",
    description:
      "Mistral AI develops efficient and open-weight artificial intelligence models designed for research, developers and enterprise applications.",
    category: "Generative AI",
    location: "Paris, France",
    stage: "Growth",
    score: 91,
    founded: 2023,
    employees: "500+",
    website: "https://mistral.ai",
    innovation: 94,
    momentum: 93,
    enterprise: 88,
    products: [
      "Mistral Models",
      "Le Chat",
      "Mistral API",
      "Codestral",
    ],
  },

  {
    id: 7,
    name: "Perplexity",
    slug: "perplexity",
    description:
      "Perplexity is an AI-powered answer engine that combines large language models with web search to provide research-focused responses.",
    category: "AI Search",
    location: "San Francisco, USA",
    stage: "Growth",
    score: 90,
    founded: 2022,
    employees: "300+",
    website: "https://www.perplexity.ai",
    innovation: 92,
    momentum: 96,
    enterprise: 84,
    products: [
      "Perplexity Search",
      "Perplexity Pro",
      "Sonar API",
      "Deep Research",
    ],
  },

  {
    id: 8,
    name: "Cohere",
    slug: "cohere",
    description:
      "Cohere provides enterprise-focused AI models and infrastructure for organizations building secure and scalable AI applications.",
    category: "Enterprise AI",
    location: "Toronto, Canada",
    stage: "Growth",
    score: 89,
    founded: 2019,
    employees: "500+",
    website: "https://cohere.com",
    innovation: 91,
    momentum: 88,
    enterprise: 95,
    products: [
      "Command",
      "Embed",
      "Rerank",
      "Cohere Platform",
    ],
  },

  {
    id: 9,
    name: "Hugging Face",
    slug: "hugging-face",
    description:
      "Hugging Face provides an open platform and community for machine learning models, datasets and AI development tools.",
    category: "AI Developer Platform",
    location: "New York, USA",
    stage: "Growth",
    score: 93,
    founded: 2016,
    employees: "500+",
    website: "https://huggingface.co",
    innovation: 96,
    momentum: 93,
    enterprise: 90,
    products: [
      "Model Hub",
      "Datasets",
      "Transformers",
      "Inference API",
    ],
  },

  {
    id: 10,
    name: "Scale AI",
    slug: "scale-ai",
    description:
      "Scale AI provides data infrastructure and AI development platforms that help organizations build, evaluate and deploy machine learning systems.",
    category: "AI Data Infrastructure",
    location: "San Francisco, USA",
    stage: "Growth",
    score: 92,
    founded: 2016,
    employees: "1,000+",
    website: "https://scale.com",
    innovation: 93,
    momentum: 94,
    enterprise: 96,
    products: [
      "Scale Data Engine",
      "GenAI Platform",
      "AI Evaluation",
      "Scale Donovan",
    ],
  },
];

export function getCompanyBySlug(
  slug: string
): Company | undefined {
  return companies.find(
    (company) => company.slug === slug
  );
}

export function searchCompanies(
  search: string = "",
  category: string = "",
  stage: string = "",
  location: string = "",
  sort: string = "relevance"
): Company[] {
  let result = [...companies];

  const searchTerm = search.trim().toLowerCase();

  if (searchTerm) {
    result = result.filter((company) => {
      return (
        company.name.toLowerCase().includes(searchTerm) ||
        company.description
          .toLowerCase()
          .includes(searchTerm) ||
        company.category
          .toLowerCase()
          .includes(searchTerm) ||
        company.location
          .toLowerCase()
          .includes(searchTerm)
      );
    });
  }

  if (category) {
    result = result.filter(
      (company) => company.category === category
    );
  }

  if (stage) {
    result = result.filter(
      (company) => company.stage === stage
    );
  }

  if (location) {
    result = result.filter(
      (company) => company.location === location
    );
  }

  switch (sort) {
    case "score-desc":
      result.sort((a, b) => b.score - a.score);
      break;

    case "score-asc":
      result.sort((a, b) => a.score - b.score);
      break;

    case "name-asc":
      result.sort((a, b) =>
        a.name.localeCompare(b.name)
      );
      break;

    case "name-desc":
      result.sort((a, b) =>
        b.name.localeCompare(a.name)
      );
      break;

    default:
      break;
  }

  return result;
}