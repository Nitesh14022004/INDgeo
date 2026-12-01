export type Application = {
  number: string;
  title: string;
  description: string;
  imagePath: string;
  visualLabel: string;
  services: { title: string; href: string }[];
};

export const applications: Application[] = [
  {
    number: "01",
    title: "Aerial mapping",
    description:
      "Processed aerial imagery can provide a detailed spatial view of an area for mapping, documentation and measurement.",
    imagePath: "/images/applications/aerial-mapping.jpg",
    visualLabel: "Aerial mapping",
    services: [{ title: "Photogrammetry", href: "/services/photogrammetry" }],
  },
  {
    number: "02",
    title: "3D spatial data",
    description:
      "Photogrammetry and LiDAR can be used to create three-dimensional representations of terrain, structures and other physical features.",
    imagePath: "/images/applications/3d-spatial-data.jpg",
    visualLabel: "3D spatial data",
    services: [
      { title: "Photogrammetry", href: "/services/photogrammetry" },
      { title: "LiDAR", href: "/services/lidar" },
    ],
  },
  {
    number: "03",
    title: "Terrain analysis",
    description:
      "Elevation and surface information can support the study of terrain form, surface variation and spatial relationships.",
    imagePath: "/images/applications/terrain-analysis.jpg",
    visualLabel: "Terrain analysis",
    services: [{ title: "LiDAR", href: "/services/lidar" }],
  },
  {
    number: "04",
    title: "Infrastructure",
    description:
      "Spatial datasets can support the documentation, measurement and analysis of infrastructure and built environments.",
    imagePath: "/images/applications/infrastructure.jpg",
    visualLabel: "Infrastructure",
    services: [
      { title: "Photogrammetry", href: "/services/photogrammetry" },
      { title: "LiDAR", href: "/services/lidar" },
    ],
  },
  {
    number: "05",
    title: "Roof Measurement",
    description:
      "Aerial imagery and spatial processing can support the derivation of roof dimensions, areas and geometry.",
    imagePath: "/images/applications/roof-measurement.jpg",
    visualLabel: "Roof Measurement",
    services: [{ title: "Roof Measurement", href: "/services/roof-measurement" }],
  },
  {
    number: "06",
    title: "LiDAR mapping",
    description:
      "LiDAR point-cloud data can provide detailed three-dimensional information for mapping, elevation analysis and terrain-related applications.",
    imagePath: "/images/applications/lidar-mapping.jpg",
    visualLabel: "LiDAR mapping",
    services: [{ title: "LiDAR", href: "/services/lidar" }],
  },
];
