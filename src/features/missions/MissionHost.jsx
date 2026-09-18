import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { BreakTheGateMission } from './BreakTheGateMission';
import { EchoChamberMission } from './EchoChamberMission';
import { GhostInTheNetworkMission } from './GhostInTheNetworkMission';

export const MissionHost = () => {
  const { missionId } = useParams();

  switch (missionId) {
    case 'sql-001':
      return <BreakTheGateMission />;
    case 'xss-001':
      return <EchoChamberMission />;
    case 'recon-001':
      return <GhostInTheNetworkMission />;
    default:
      return <Navigate to="/learning" replace />;
  }
};
