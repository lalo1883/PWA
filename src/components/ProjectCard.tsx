import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

interface ProjectCardProps {
    title: string;
    description: string;
    tags: string[];
    image?: string;
    link?: string;
    github?: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, description, tags, image, link, github }) => {
    return (
        <div className="glass-card overflow-hidden group hover:border-blue-500/30 transition-all duration-500">
            <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b] to-transparent z-10" />
                {image ? (
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-blue-900/20 to-purple-900/20" />
                )}
            </div>

            <div className="p-6 relative z-20 -mt-12">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-serif font-bold text-white group-hover:text-blue-400 transition-colors">
                        {title}
                    </h3>
                    <div className="flex space-x-3">
                        {github && (
                            <a href={github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                <Github size={20} />
                            </a>
                        )}
                        {link && (
                            <a href={link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                <ExternalLink size={20} />
                            </a>
                        )}
                    </div>
                </div>

                <p className="text-gray-400 mb-6 line-clamp-3">
                    {description}
                </p>

                <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                        <span
                            key={tag}
                            className="text-xs font-medium px-3 py-1 rounded-full bg-white/5 text-gray-300 border border-white/5"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;
