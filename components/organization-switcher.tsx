'use client';

import { useOrganization } from '@/context/organization-context';
import { Button } from '@/components/ui/button';
import { Building2, Plus } from 'lucide-react';

interface OrganizationSwitcherProps {
  onCreateNew: () => void;
  currentUserRole?: 'Owner' | 'Admin' | 'Accountant' | 'Viewer' | 'CFO' | null;
}

export function OrganizationSwitcher({
  onCreateNew,
  currentUserRole,
}: OrganizationSwitcherProps) {
  const { currentOrganization } = useOrganization();

  const isAccountant = currentUserRole === 'Accountant';

  // ✅ LOADING STATE
  if (!currentOrganization) {
    return (
      <div className="px-3 py-2 bg-muted rounded-lg text-sm text-foreground">
        Loading organization...
      </div>
    );
  }

  // ✅ IF NO ORG (edge case)
  if (!currentOrganization?.id) {
    if (isAccountant) {
      return (
        <div className="px-3 py-2 bg-muted rounded-lg text-sm text-foreground">
          No organization assigned
        </div>
      );
    }

    return (
      <div className="flex items-center gap-2">
        <Button onClick={onCreateNew} size="sm" className="gap-2">
          <Plus size={16} />
          New Organization
        </Button>
      </div>
    );
  }

  // ✅ MAIN UI (single org display)
  return (
    <div className="flex items-center gap-2 px-3 py-2 bg-muted rounded-lg">
      <Building2 size={18} />

      <div className="flex flex-col">
        <span className="font-medium text-sm">
          {currentOrganization.name}
        </span>
        <span className="text-xs text-muted-foreground">
          {currentOrganization.email}
        </span>
      </div>
    </div>
  );
}