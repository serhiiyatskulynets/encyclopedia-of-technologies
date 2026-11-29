import { useState, useMemo } from 'react';
import technologies from '../data/technologies';

export function useTechnologies() {
    const [selectedCategory, setSelectedCategory] = useState('ALL');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredTechnologies = useMemo(() => {
        return technologies.filter((technology) => {
            const matchesCategory =
                selectedCategory === 'ALL' ||
                technology.category === selectedCategory;

            const matchesSearch = technology.name
                .toLowerCase()
                .includes(searchQuery.toLowerCase().trim());

            return matchesCategory && matchesSearch;
        });
    }, [selectedCategory, searchQuery]);

    return {
        technologies: filteredTechnologies,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
    };
}
