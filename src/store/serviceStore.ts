import { create } from 'zustand';
import { Service } from '../types/index';
import { services as dataServices, getServiceById as getDataServiceById } from '../data/data';

// Extend the data service type to match the required Service type
const services: Service[] = dataServices.map(service => ({
    ...service,
    duration: '2 weeks', // Default duration
    deliverables: ['Final Design', 'Source Files', 'Documentation'] // Default deliverables
}));

interface ServiceStore {
    services: Service[];
    selectedService: Service | null;
    filteredServices: Service[];
    searchQuery: string;
    selectedCategory: string | null;
    priceRange: [number, number];
    sortBy: string;
    selectedSeverity: string;
    durationFilter: string[];
    setSearchQuery: (query: string) => void;
    setSelectedCategory: (category: string | null) => void;
    setPriceRange: (range: [number, number]) => void;
    setSortBy: (sort: string) => void;
    setSelectedSeverity: (severity: string) => void;
    setDurationFilter: (durations: string[]) => void;
    setSelectedService: (service: Service | null) => void;
    getServiceById: (id: string) => Service | undefined;
    getFeaturedServices: () => Service[];
    updateFilteredServices: () => void;
}

export const useServiceStore = create<ServiceStore>()((set, get) => ({
    services,
    selectedService: null,
    filteredServices: services,
    searchQuery: '',
    selectedCategory: null,
    priceRange: [0, 3000],
    sortBy: 'recent',
    selectedSeverity: 'all',
    durationFilter: [],

    setSearchQuery: (query) => {
        set({ searchQuery: query });
        get().updateFilteredServices();
    },

    setSelectedCategory: (category) => {
        set({ selectedCategory: category });
        get().updateFilteredServices();
    },

    setPriceRange: (range) => {
        set({ priceRange: range });
        get().updateFilteredServices();
    },

    setSortBy: (sort) => {
        set({ sortBy: sort });
        get().updateFilteredServices();
    },

    setSelectedSeverity: (severity) => {
        set({ selectedSeverity: severity });
        get().updateFilteredServices();
    },

    setDurationFilter: (durations) => {
        set({ durationFilter: durations });
        get().updateFilteredServices();
    },

    setSelectedService: (service) => {
        set({ selectedService: service });
    },

    getServiceById: (id) => {
        return getDataServiceById(id);
    },

    getFeaturedServices: () => {
        return services.filter(service => service.isFeatured);
    },

    updateFilteredServices: () => {
        const {
            services,
            searchQuery,
            selectedCategory,
            priceRange,
            sortBy,
            selectedSeverity,
            durationFilter
        } = get();

        let filtered = services.filter(service => {
            // Category filter
            const matchesCategory = !selectedCategory || selectedCategory === "all" || service.category === selectedCategory;

            // Price range filter
            const matchesPrice = service.price >= priceRange[0] && service.price <= priceRange[1];

            // Search query filter
            const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                service.description.toLowerCase().includes(searchQuery.toLowerCase());

            // Severity filter
            const matchesSeverity = selectedSeverity === 'all' || service.severity === selectedSeverity;

            // Duration filter
            const matchesDuration = durationFilter.length === 0 || durationFilter.includes(service.duration);

            return matchesCategory && matchesPrice && matchesSearch && matchesSeverity && matchesDuration;
        });

        // Sort the filtered services
        filtered.sort((a, b) => {
            switch (sortBy) {
                case 'price-low':
                    return a.price - b.price;
                case 'price-high':
                    return b.price - a.price;
                case 'rating':
                    return 4.9 - 4.8; // Placeholder for actual rating comparison
                case 'recent':
                default:
                    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
            }
        });

        set({ filteredServices: filtered });
    }
})); 