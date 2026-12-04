"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { destinations as defaultDestinations } from "@/data/destinations";
import { fleet as defaultFleet } from "@/data/fleet";
import { packages as defaultPackages } from "@/data/packages";

export interface QuickServiceItem {
  id?: string;
  title: string;
  desc: string;
  iconName?: string;
  image: string;
  href: string;
}

export interface Lead {
  id: string;
  phone: string;
  name?: string;
  source?: string;
  created_at: string;
}

const initialServices: QuickServiceItem[] = [
  {
    title: "Tour Packages",
    desc: "Curated all-inclusive family & couples packages.",
    iconName: "MapPin",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80",
    href: "/packages",
  },
  {
    title: "Car Rental",
    desc: "Clean sedans & SUVs with local experienced drivers.",
    iconName: "Car",
    image: "/images/fleet/innova-crysta.jpg",
    href: "/fleet",
  },
  {
    title: "Tempo Traveller",
    desc: "Spacious luxury passenger vans for family & groups.",
    iconName: "Users",
    image: "/images/fleet/tempo-traveller-1.jpg",
    href: "/fleet",
  },
  {
    title: "Bus Rental",
    desc: "Large coaches for weddings, events & conventions.",
    iconName: "Car",
    image: "/images/fleet/luxury-bus-1.jpg",
    href: "/fleet",
  },
  {
    title: "Airport Transfers",
    desc: "Timely, reliable pick and drops to MAA Airport.",
    iconName: "PlaneTakeoff",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=600&q=80",
    href: "/services",
  },
];

const initialFleetCategories = [
  { label: "All Fleet", value: "All" },
  { label: "Buses (54 Seater)", value: "Luxury & Large Buses" },
  { label: "Mini Coaches (20–30)", value: "Mini & Mid-Size Coaches" },
  { label: "Tempo Travellers", value: "Tempo Travellers" },
  { label: "Cars & SUVs", value: "Premium Cars & SUVs" },
];

interface AdminContextType {
  isAdmin: boolean;
  isPasswordModalOpen: boolean;
  isLeadsDrawerOpen: boolean;
  openPasswordModal: () => void;
  closePasswordModal: () => void;
  loginAdmin: (password: string) => boolean;
  logoutAdmin: () => void;
  openLeadsDrawer: () => void;
  closeLeadsDrawer: () => void;
  
  // Leads data
  leads: Lead[];
  refreshLeads: () => Promise<void>;
  deleteLead: (id: string) => Promise<void>;

  // Quick Services
  services: QuickServiceItem[];
  updateServiceImage: (index: number, newImageUrl: string) => Promise<void>;
  addServiceBox: (service: QuickServiceItem) => Promise<void>;
  deleteServiceBox: (index: number) => Promise<void>;

  // Destinations
  destinations: any[];
  addDestination: (dest: any) => Promise<void>;
  updateDestinationImage: (id: string, newImageUrl: string) => Promise<void>;
  deleteDestination: (id: string) => Promise<void>;

  // Fleet Categories & Vehicles
  fleetCategories: { label: string; value: string }[];
  addFleetCategory: (label: string, value: string) => Promise<void>;
  vehicles: any[];
  addVehicle: (vehicle: any) => Promise<void>;
  updateVehicle: (id: string, updated: any) => Promise<void>;
  deleteVehicle: (id: string) => Promise<void>;

  // Tour Packages
  packages: any[];
  addPackage: (pkg: any) => Promise<void>;
  updatePackage: (id: string, updated: any) => Promise<void>;
  deletePackage: (id: string) => Promise<void>;

  // File Upload Helper
  uploadImage: (file: File) => Promise<string>;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState<boolean>(false);
  const [isLeadsDrawerOpen, setIsLeadsDrawerOpen] = useState<boolean>(false);

  // Dynamic Content States
  const [services, setServices] = useState<QuickServiceItem[]>(initialServices);
  const [destinations, setDestinations] = useState<any[]>(defaultDestinations);
  const [fleetCategories, setFleetCategories] = useState<{ label: string; value: string }[]>(initialFleetCategories);
  const [vehicles, setVehicles] = useState<any[]>(defaultFleet);
  const [packages, setPackages] = useState<any[]>(defaultPackages);
  const [leads, setLeads] = useState<Lead[]>([]);

  // 1. Initialize admin state from localStorage
  useEffect(() => {
    try {
      const savedAdmin = localStorage.getItem("sms_admin_authenticated");
      if (savedAdmin === "true") {
        setIsAdmin(true);
      }
    } catch (e) {}
  }, []);

  // 2. Fetch CMS dynamic data from Supabase
  const loadCmsData = useCallback(async () => {
    try {
      // Services
      const resServices = await fetch("/api/cms?key=services");
      const dataServices = await resServices.json();
      if (dataServices?.data && Array.isArray(dataServices.data) && dataServices.data.length > 0) {
        setServices(dataServices.data);
      }

      // Destinations
      const resDest = await fetch("/api/cms?key=destinations");
      const dataDest = await resDest.json();
      if (dataDest?.data && Array.isArray(dataDest.data) && dataDest.data.length > 0) {
        setDestinations(dataDest.data);
      }

      // Fleet Categories
      const resCats = await fetch("/api/cms?key=fleet_categories");
      const dataCats = await resCats.json();
      if (dataCats?.data && Array.isArray(dataCats.data) && dataCats.data.length > 0) {
        setFleetCategories(dataCats.data);
      }

      // Vehicles
      const resVehicles = await fetch("/api/cms?key=vehicles");
      const dataVehicles = await resVehicles.json();
      if (dataVehicles?.data && Array.isArray(dataVehicles.data) && dataVehicles.data.length > 0) {
        setVehicles(dataVehicles.data);
      }

      // Packages
      const resPackages = await fetch("/api/cms?key=packages");
      const dataPackages = await resPackages.json();
      if (dataPackages?.data && Array.isArray(dataPackages.data) && dataPackages.data.length > 0) {
        setPackages(dataPackages.data);
      }
    } catch (err) {
      console.warn("Could not load remote CMS data, using local defaults", err);
    }
  }, []);

  // 3. Fetch Leads
  const refreshLeads = useCallback(async () => {
    try {
      const res = await fetch("/api/leads");
      const data = await res.json();
      if (data?.leads) {
        setLeads(data.leads);
      }
    } catch (err) {
      console.error("Error refreshing leads:", err);
    }
  }, []);

  useEffect(() => {
    loadCmsData();
    refreshLeads();
  }, [loadCmsData, refreshLeads]);

  // Auth methods
  const openPasswordModal = () => setIsPasswordModalOpen(true);
  const closePasswordModal = () => setIsPasswordModalOpen(false);

  const loginAdmin = (password: string) => {
    if (password === "111") {
      setIsAdmin(true);
      try {
        localStorage.setItem("sms_admin_authenticated", "true");
      } catch (e) {}
      setIsPasswordModalOpen(false);
      refreshLeads();
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdmin(false);
    try {
      localStorage.removeItem("sms_admin_authenticated");
    } catch (e) {}
  };

  const openLeadsDrawer = () => {
    refreshLeads();
    setIsLeadsDrawerOpen(true);
  };
  const closeLeadsDrawer = () => setIsLeadsDrawerOpen(false);

  const deleteLead = async (id: string) => {
    try {
      await fetch(`/api/leads?id=${id}`, { method: "DELETE" });
      setLeads((prev) => prev.filter((lead) => lead.id !== id));
    } catch (err) {
      console.error("Failed to delete lead:", err);
    }
  };

  // Image upload helper
  const uploadImage = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    if (!res.ok || !data.url) {
      throw new Error(data.error || "Failed to upload image");
    }

    return data.url;
  };

  // Save to CMS helper
  const persistCms = async (key: string, data: any) => {
    try {
      await fetch("/api/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, data }),
      });
    } catch (e) {
      console.error(`Failed to persist ${key}:`, e);
    }
  };

  // Quick Services Actions
  const updateServiceImage = async (index: number, newImageUrl: string) => {
    const updated = [...services];
    if (updated[index]) {
      updated[index] = { ...updated[index], image: newImageUrl };
      setServices(updated);
      await persistCms("services", updated);
    }
  };

  const addServiceBox = async (service: QuickServiceItem) => {
    const updated = [...services, service];
    setServices(updated);
    await persistCms("services", updated);
  };

  const deleteServiceBox = async (index: number) => {
    const updated = services.filter((_, i) => i !== index);
    setServices(updated);
    await persistCms("services", updated);
  };

  // Destinations Actions
  const addDestination = async (dest: any) => {
    const updated = [dest, ...destinations];
    setDestinations(updated);
    await persistCms("destinations", updated);
  };

  const updateDestinationImage = async (id: string, newImageUrl: string) => {
    const updated = destinations.map((d) => (d.id === id ? { ...d, image: newImageUrl } : d));
    setDestinations(updated);
    await persistCms("destinations", updated);
  };

  const deleteDestination = async (id: string) => {
    const updated = destinations.filter((d) => d.id !== id);
    setDestinations(updated);
    await persistCms("destinations", updated);
  };

  // Fleet & Category Actions
  const addFleetCategory = async (label: string, value: string) => {
    const exists = fleetCategories.some((c) => c.value === value);
    if (!exists) {
      const updated = [...fleetCategories, { label, value }];
      setFleetCategories(updated);
      await persistCms("fleet_categories", updated);
    }
  };

  const addVehicle = async (vehicle: any) => {
    const updated = [vehicle, ...vehicles];
    setVehicles(updated);
    await persistCms("vehicles", updated);
  };

  const updateVehicle = async (id: string, updatedVehicle: any) => {
    const updated = vehicles.map((v) => (v.id === id ? { ...v, ...updatedVehicle } : v));
    setVehicles(updated);
    await persistCms("vehicles", updated);
  };

  const deleteVehicle = async (id: string) => {
    const updated = vehicles.filter((v) => v.id !== id);
    setVehicles(updated);
    await persistCms("vehicles", updated);
  };

  // Packages Actions
  const addPackage = async (pkg: any) => {
    const updated = [pkg, ...packages];
    setPackages(updated);
    await persistCms("packages", updated);
  };

  const updatePackage = async (id: string, updatedPkg: any) => {
    const updated = packages.map((p) => (p.id === id ? { ...p, ...updatedPkg } : p));
    setPackages(updated);
    await persistCms("packages", updated);
  };

  const deletePackage = async (id: string) => {
    const updated = packages.filter((p) => p.id !== id);
    setPackages(updated);
    await persistCms("packages", updated);
  };

  return (
    <AdminContext.Provider
      value={{
        isAdmin,
        isPasswordModalOpen,
        isLeadsDrawerOpen,
        openPasswordModal,
        closePasswordModal,
        loginAdmin,
        logoutAdmin,
        openLeadsDrawer,
        closeLeadsDrawer,
        leads,
        refreshLeads,
        deleteLead,
        services,
        updateServiceImage,
        addServiceBox,
        deleteServiceBox,
        destinations,
        addDestination,
        updateDestinationImage,
        deleteDestination,
        fleetCategories,
        addFleetCategory,
        vehicles,
        addVehicle,
        updateVehicle,
        deleteVehicle,
        packages,
        addPackage,
        updatePackage,
        deletePackage,
        uploadImage,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error("useAdmin must be used within an AdminProvider");
  }
  return context;
}

