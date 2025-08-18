export interface Language {
  code: "fr" | "en"
  name: string
}

export interface MenuItem {
  name: string
  description: string
  price?: string
}

export interface Menu {
  title: string
  price: string
  items: MenuItem[]
  highlight?: boolean
}

export interface CocktailFormula {
  name: string
  description: string
  duration: string
  price: string
  popular?: boolean
}

export interface BookingFormData {
  date: string
  location: string
  guests: string
  formula: string
  message: string
}

export interface ContactInfo {
  email: string
  phone: string
  instagram: string
  coverage: string
}
