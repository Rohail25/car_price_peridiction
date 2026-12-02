import {
  Activity,
  AirVent,
  Apple,
  Armchair,
  ArrowUpDown,
  Blinds,
  Camera,
  Car,
  CassetteTape,
  CircleDot,
  CloudFog,
  Disc,
  Disc3,
  Fan,
  Flame,
  Gauge,
  KeyRound,
  KeySquare,
  Lightbulb,
  LockKeyhole,
  MonitorPlay,
  Navigation,
  Orbit,
  Power,
  Radar,
  Radio,
  Refrigerator,
  ScanEye,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Snowflake,
  Speaker,
  Sun,
  SunMedium,
  Thermometer,
  Tv,
  Usb,
  Video,
  Volume2,
  Wind,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type EquipmentItem = {
  key: string;
  label: string;
  icon: LucideIcon;
};

export type EquipmentCategory = {
  id: string;
  title: string;
  short: string;
  icon: LucideIcon;
  items: readonly EquipmentItem[];
};

/**
 * The single authoritative list of the 44 `has_*` equipment indicators.
 * The form, payload builder, review screen and result screen all read
 * from this file.
 */
export const EQUIPMENT_CATEGORIES = [
  {
    id: "comfort",
    title: "Comfort & Convenience",
    short: "Comfort",
    icon: Armchair,
    items: [
      { key: "has_air_conditioning", label: "Air Conditioning", icon: Snowflake },
      { key: "has_power_steering", label: "Power Steering", icon: Gauge },
      { key: "has_power_locks", label: "Power Locks", icon: LockKeyhole },
      { key: "has_power_mirrors", label: "Power Mirrors", icon: Blinds },
      { key: "has_power_windows", label: "Power Windows", icon: Wind },
      { key: "has_keyless_entry", label: "Keyless Entry", icon: KeyRound },
      { key: "has_climate_control", label: "Climate Control", icon: Thermometer },
      { key: "has_push_start", label: "Push Start", icon: Power },
      { key: "has_rear_ac_vents", label: "Rear AC Vents", icon: AirVent },
      { key: "has_power_seats", label: "Power Seats", icon: Armchair },
      { key: "has_ventilated_seats", label: "Ventilated Seats", icon: Fan },
      { key: "has_heated_seats", label: "Heated Seats", icon: Flame },
      { key: "has_coolbox", label: "Coolbox", icon: Refrigerator },
    ],
  },
  {
    id: "safety",
    title: "Safety & Security",
    short: "Safety",
    icon: ShieldCheck,
    items: [
      { key: "has_abs", label: "ABS", icon: Disc3 },
      { key: "has_immobilizer_key", label: "Immobilizer Key", icon: KeySquare },
      { key: "has_air_bags", label: "Air Bags", icon: Shield },
      { key: "has_traction_control", label: "Traction Control", icon: Activity },
      { key: "has_parking_sensors", label: "Parking Sensors", icon: Radar },
      { key: "has_rear_camera", label: "Rear Camera", icon: Camera },
      { key: "has_front_camera", label: "Front Camera", icon: Video },
      { key: "has_360_camera", label: "360° Camera", icon: Orbit },
      {
        key: "has_tyre_pressure_monitoring_system_tpms",
        label: "Tyre Pressure Monitoring",
        icon: CircleDot,
      },
    ],
  },
  {
    id: "entertainment",
    title: "Entertainment & Connectivity",
    short: "Infotainment",
    icon: Radio,
    items: [
      { key: "has_am_fm_radio", label: "AM/FM Radio", icon: Radio },
      { key: "has_cd_player", label: "CD Player", icon: Disc },
      { key: "has_dvd_player", label: "DVD Player", icon: Disc3 },
      { key: "has_front_speakers", label: "Front Speakers", icon: Speaker },
      { key: "has_rear_speakers", label: "Rear Speakers", icon: Volume2 },
      {
        key: "has_infotainment_system",
        label: "Infotainment System",
        icon: MonitorPlay,
      },
      { key: "has_navigation_system", label: "Navigation System", icon: Navigation },
      { key: "has_android_auto", label: "Android Auto", icon: Smartphone },
      { key: "has_apple_carplay", label: "Apple CarPlay", icon: Apple },
      {
        key: "has_usb_and_auxillary_cable",
        label: "USB & Auxiliary",
        icon: Usb,
      },
      {
        key: "has_rear_seat_entertainment",
        label: "Rear Seat Entertainment",
        icon: Tv,
      },
    ],
  },
  {
    id: "exterior",
    title: "Exterior & Driving",
    short: "Exterior",
    icon: Car,
    items: [
      { key: "has_alloy_rims", label: "Alloy Rims", icon: CircleDot },
      { key: "has_sun_roof", label: "Sun Roof", icon: Sun },
      { key: "has_panoramic_sunroof", label: "Panoramic Sunroof", icon: SunMedium },
      { key: "has_front_fog_lights", label: "Front Fog Lights", icon: CloudFog },
      { key: "has_drls", label: "DRLs", icon: Lightbulb },
      { key: "has_led_headlights", label: "LED Headlights", icon: Zap },
      { key: "has_cruise_control", label: "Cruise Control", icon: Gauge },
      {
        key: "has_steering_switches",
        label: "Steering Switches",
        icon: SlidersHorizontal,
      },
      { key: "has_paddle_shifters", label: "Paddle Shifters", icon: ArrowUpDown },
      {
        key: "has_head_up_display_hud",
        label: "Head-Up Display",
        icon: ScanEye,
      },
      { key: "has_cassette_player", label: "Cassette Player", icon: CassetteTape },
    ],
  },
] as const;

export type EquipmentKey =
  (typeof EQUIPMENT_CATEGORIES)[number]["items"][number]["key"];

export const EQUIPMENT_ITEMS: readonly EquipmentItem[] =
  EQUIPMENT_CATEGORIES.flatMap(
    (category) => category.items as readonly EquipmentItem[],
  );

export const EQUIPMENT_KEYS = EQUIPMENT_ITEMS.map((item) => item.key);

export const TOTAL_EQUIPMENT = EQUIPMENT_KEYS.length;

export const EQUIPMENT_LABELS: Record<string, string> = Object.fromEntries(
  EQUIPMENT_ITEMS.map((item) => [item.key, item.label]),
);

export function createEmptyEquipment(): Record<EquipmentKey, boolean> {
  return Object.fromEntries(
    EQUIPMENT_KEYS.map((key) => [key, false]),
  ) as Record<EquipmentKey, boolean>;
}
