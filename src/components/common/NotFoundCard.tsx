'use client';

import Link from 'next/link';
import { ReactNode } from 'react';
import { IoHomeOutline, IoArrowBackOutline } from 'react-icons/io5';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

interface NotFoundCardProps {
  title: string;
  description: string;
  subtitle?: string;
  icon?: ReactNode;
  errorCode?: string;
  suggestions?: ReactNode;
  examples?: ReactNode;
  primaryAction?: {
    href: string;
    label: string;
    icon?: ReactNode;
  };
  secondaryAction?: {
    href: string;
    label: string;
    icon?: ReactNode;
  };
  customActions?: ReactNode;
  footerInfo?: string;
  theme?: 'default' | 'pokemon';
}

export function NotFoundCard({
  title,
  description,
  subtitle,
  icon,
  errorCode = '404',
  suggestions,
  examples,
  primaryAction,
  secondaryAction,
  customActions,
  footerInfo,
  theme = 'default'
}: NotFoundCardProps) {
  const themeClasses = {
    default: 'bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800',
    pokemon: 'bg-gradient-to-br from-purple-600 to-purple-900'
  };

  const errorTextClasses = {
    default: 'text-gray-200 dark:text-gray-700',
    pokemon: 'text-purple-200 dark:text-purple-700'
  };

  return (
    <div className={`min-h-screen ${themeClasses[theme]} flex items-center justify-center p-4`}>
      <div className="max-w-lg w-full text-center">
        <Card className="p-8 bg-white dark:bg-gray-800 shadow-2xl">
          {/* Icono y número de error */}
          <div className="mb-8">
            <div className="relative mb-6">
              <div className={`text-8xl font-bold ${errorTextClasses[theme]} select-none`}>
                {errorCode}
              </div>
              {icon && (
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl">
                  {icon}
                </div>
              )}
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
              {title}
            </h1>
            
            <p className="text-gray-600 dark:text-gray-300 text-lg mb-2">
              {description}
            </p>
            
            {subtitle && (
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                {subtitle}
              </p>
            )}
          </div>

          {/* Sugerencias */}
          {suggestions && (
            <div className="mb-6">
              {suggestions}
            </div>
          )}

          {/* Ejemplos */}
          {examples && (
            <div className="mb-8">
              {examples}
            </div>
          )}

          {/* Botones de navegación */}
          <div className="space-y-3">
            {primaryAction && (
              <Link href={primaryAction.href} className="block">
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                >
                  {primaryAction.icon}
                  {primaryAction.label}
                </Button>
              </Link>
            )}

            {secondaryAction && (
              <Link href={secondaryAction.href} className="block">
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-full"
                >
                  {secondaryAction.icon}
                  {secondaryAction.label}
                </Button>
              </Link>
            )}

            {customActions && customActions}

            <Button
              variant="ghost"
              size="md"
              className="w-full"
              onClick={() => window.history.back()}
            >
              <IoArrowBackOutline className="text-lg" />
              Volver atrás
            </Button>
          </div>

          {/* Footer info */}
          {footerInfo && (
            <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-600">
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {footerInfo}
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}