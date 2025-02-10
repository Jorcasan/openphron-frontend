import React, { useEffect, useState } from 'react';
import { useAccount } from 'wagmi';
import { useNavigate } from 'react-router-dom';
import {
    Card,
    CardContent,
    Typography,
    Grid,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    CircularProgress,
    Alert,
    Box,
    Chip,
    IconButton,
    Tooltip,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    MenuItem,
    Select,
    FormControl,
    InputLabel
} from '@mui/material';
import { Users, Coins, Activity, RefreshCw, Ban, Clock, Plus, TrendingUp, AlertTriangle, Code, TestTube, ChevronDown, ChevronUp } from 'lucide-react';
import serverProvider from '../../AImarketplace/service/serverProvider';

interface SystemStats {
    userStats: {
        totalUsers: number;
        activeUsers: number;
        totalTokensUsed: number;
    };
    blockchainStats: {
        blockNumbers: Array<{
            id: string;
            latestBlock: number;
        }>;
    };
}

interface UserUsage {
    address: string;
    remainingTokens: number;
    remainingDays: number;
    tokenUsage: number;
}

interface AdminAction {
    type: 'suspend' | 'extend' | 'addTokens';
    address: string;
    value?: number;
}

interface ErrorStats {
    today: {
        compileErrors: number;
        testErrors: number;
        total: number;
    };
    week: {
        compileErrors: number;
        testErrors: number;
        total: number;
    };
    mostCommonCompileError: {
        message: string;
        count: number;
    } | null;
    mostCommonTestError: {
        message: string;
        count: number;
    } | null;
}

const AdminDashboard = () => {
    const [stats, setStats] = useState<SystemStats | null>(null);
    const [usageData, setUsageData] = useState<UserUsage[]>([]);
    const [errorLogs, setErrorLogs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [refreshing, setRefreshing] = useState(false);
    const { address } = useAccount();
    const navigate = useNavigate();
    const [actionDialog, setActionDialog] = useState<{
        open: boolean;
        action: AdminAction | null;
    }>({
        open: false,
        action: null
    });
    const [actionValue, setActionValue] = useState<number>(0);
    const [errorStats, setErrorStats] = useState<ErrorStats | null>(null);
    const [timeRange, setTimeRange] = useState<'day' | 'week' | 'month'>('day');
    const [expandedSection, setExpandedSection] = useState<'compile' | 'test' | null>(null);

    // Check admin access
    useEffect(() => {
        const checkAdminAccess = () => {
            if (!address) {
                navigate('/');
                return;
            }

            const adminAddresses = process.env.REACT_APP_ADMIN_ADDRESSES
            if (!adminAddresses) {
                navigate('/dashboard');
            }
        };

        checkAdminAccess();
    }, [address, navigate]);

    const fetchAdminData = async () => {
        try {
            setRefreshing(true);
            const [statsResponse, usageResponse, errorStatsResponse] = await Promise.all([
                serverProvider.getSystemStats(),
                serverProvider.getUserUsageData(),
                serverProvider.getErrorStats()
            ]);
            setStats(statsResponse);
            setUsageData(usageResponse);
            setErrorStats(errorStatsResponse);
        } catch (err: any) {
            // if (err?.response?.status === 401) {
            //     navigate('/');
            // } else if (err?.response?.status === 403) {
            //     navigate('/dashboard');
            // } else {
            //     setError(err.message || 'Failed to fetch admin data');
            // }
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchAdminData();
        const interval = setInterval(fetchAdminData, 5 * 60 * 1000);
        return () => clearInterval(interval);
    }, []);

    const handleAction = async (type: 'suspend' | 'extend' | 'addTokens', address: string) => {
        setActionDialog({
            open: true,
            action: { type, address }
        });
    };

    const handleActionConfirm = async () => {
        if (!actionDialog.action) return;

        try {
            switch (actionDialog.action.type) {
                case 'suspend':
                    await serverProvider.suspendUser(actionDialog.action.address);
                    break;
                case 'extend':
                    await serverProvider.extendUserSubscription(
                        actionDialog.action.address,
                        actionValue
                    );
                    break;
                case 'addTokens':
                    await serverProvider.addUserTokens(
                        actionDialog.action.address,
                        actionValue
                    );
                    break;
            }
            await fetchAdminData();
            setActionDialog({ open: false, action: null });
            setActionValue(0);
        } catch (err: any) {
            setError(err.message || 'Failed to perform action');
        }
    };

    const getActionTitle = () => {
        if (!actionDialog.action) return '';
        switch (actionDialog.action.type) {
            case 'suspend':
                return 'Suspend User';
            case 'extend':
                return 'Extend Subscription';
            case 'addTokens':
                return 'Add Tokens';
            default:
                return '';
        }
    };

    const renderErrorSection = () => (
        <Grid container spacing={3} mb={4}>
            {/* Compile Errors Card */}
            <Grid item xs={12} md={6}>
                <Card 
                    sx={{ 
                        background: 'linear-gradient(135deg, #fbe9e7 0%, #ffffff 100%)',
                        borderRadius: 3,
                        boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                        overflow: 'hidden'
                    }}
                >
                    <Box 
                        sx={{ 
                            p: 3,
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            cursor: 'pointer',
                            '&:hover': { bgcolor: 'rgba(0,0,0,0.02)' }
                        }}
                        onClick={() => setExpandedSection(expandedSection === 'compile' ? null : 'compile')}
                    >
                        <Box display="flex" alignItems="center" gap={2}>
                            <Box 
                                sx={{ 
                                    p: 1.5,
                                    borderRadius: 2,
                                    background: 'linear-gradient(45deg, #f44336, #ff7961)',
                                    boxShadow: '0 4px 10px rgba(244, 67, 54, 0.2)'
                                }}
                            >
                                <Code size={24} color="#fff" />
                            </Box>
                            <Box>
                                <Typography variant="h6" fontWeight="bold">
                                    Compile Errors
                                </Typography>
                                <Typography color="textSecondary">
                                    {errorStats?.today.compileErrors || 0} today, {errorStats?.week.compileErrors || 0} this week
                                </Typography>
                            </Box>
                        </Box>
                        {expandedSection === 'compile' ? <ChevronUp /> : <ChevronDown />}
                    </Box>
                    {expandedSection === 'compile' && (
                        <Box p={3} pt={0}>
                            <Box 
                                sx={{ 
                                    mt: 2, 
                                    p: 2, 
                                    bgcolor: 'rgba(0,0,0,0.03)', 
                                    borderRadius: 2 
                                }}
                            >
                                <Typography variant="subtitle2" color="textSecondary" gutterBottom>
                                    Most Common Error
                                </Typography>
                                <Typography variant="body2">
                                    {errorStats?.mostCommonCompileError?.message || 'No errors'}
                                </Typography>
                                {errorStats?.mostCommonCompileError && (
                                    <Typography variant="caption" color="error">
                                        Occurred {errorStats.mostCommonCompileError.count} times today
                                    </Typography>
                                )}
                            </Box>
                        </Box>
                    )}
                </Card>
            </Grid>

            {/* Test Errors Card */}
            <Grid item xs={12} md={6}>
                <Card 
                    sx={{ 
                        background: 'linear-gradient(135deg, #e8eaf6 0%, #ffffff 100%)',
                        borderRadius: 3,
                        boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                        overflow: 'hidden'
                    }}
                >
                    <Box 
                        sx={{ 
                            p: 3,
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            cursor: 'pointer',
                            '&:hover': { bgcolor: 'rgba(0,0,0,0.02)' }
                        }}
                        onClick={() => setExpandedSection(expandedSection === 'test' ? null : 'test')}
                    >
                        <Box display="flex" alignItems="center" gap={2}>
                            <Box 
                                sx={{ 
                                    p: 1.5,
                                    borderRadius: 2,
                                    background: 'linear-gradient(45deg, #3f51b5, #7986cb)',
                                    boxShadow: '0 4px 10px rgba(63, 81, 181, 0.2)'
                                }}
                            >
                                <TestTube size={24} color="#fff" />
                            </Box>
                            <Box>
                                <Typography variant="h6" fontWeight="bold">
                                    Test Errors
                                </Typography>
                                <Typography color="textSecondary">
                                    {errorStats?.today.testErrors || 0} today, {errorStats?.week.testErrors || 0} this week
                                </Typography>
                            </Box>
                        </Box>
                        {expandedSection === 'test' ? <ChevronUp /> : <ChevronDown />}
                    </Box>
                    {expandedSection === 'test' && (
                        <Box p={3} pt={0}>
                            <Box 
                                sx={{ 
                                    mt: 2, 
                                    p: 2, 
                                    bgcolor: 'rgba(0,0,0,0.03)', 
                                    borderRadius: 2 
                                }}
                            >
                                <Typography variant="subtitle2" color="textSecondary" gutterBottom>
                                    Most Common Error
                                </Typography>
                                <Typography variant="body2">
                                    {errorStats?.mostCommonTestError?.message || 'No errors'}
                                </Typography>
                                {errorStats?.mostCommonTestError && (
                                    <Typography variant="caption" color="error">
                                        Occurred {errorStats.mostCommonTestError.count} times today
                                    </Typography>
                                )}
                            </Box>
                        </Box>
                    )}
                </Card>
            </Grid>
        </Grid>
    );

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
                <CircularProgress size={40} thickness={4} />
            </Box>
        );
    }

    if (error) {
        return (
            <Box p={3}>
                <Alert severity="error" variant="filled">{error}</Alert>
            </Box>
        );
    }

    return (
        <Box sx={{ p: 3, backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
                <Typography variant="h4" fontWeight="bold" color="primary">
                    Admin Dashboard
                </Typography>
                <Tooltip title="Refresh Data">
                    <IconButton 
                        onClick={fetchAdminData} 
                        disabled={refreshing}
                        sx={{ 
                            backgroundColor: 'white',
                            boxShadow: 1,
                            '&:hover': { backgroundColor: '#f8f8f8' }
                        }}
                    >
                        <RefreshCw className={refreshing ? 'animate-spin' : ''} size={20} />
                    </IconButton>
                </Tooltip>
            </Box>

            {/* System Stats Cards */}
            <Grid container spacing={3} mb={4}>
                <Grid item xs={12} md={4}>
                    <Card elevation={0} sx={{ height: '100%', backgroundColor: '#fff' }}>
                        <CardContent>
                            <Box display="flex" alignItems="center" mb={2}>
                                <Box sx={{ 
                                    p: 1.5, 
                                    borderRadius: 2,
                                    backgroundColor: 'primary.light',
                                    display: 'flex',
                                    alignItems: 'center',
                                    mr: 2
                                }}>
                                    <Users size={24} color="#1976d2" />
                                </Box>
                                <Box>
                                    <Typography variant="h6" fontWeight="bold">
                                        {stats?.userStats.totalUsers || 0}
                                    </Typography>
                                    <Typography color="textSecondary" variant="body2">
                                        Total Users
                                    </Typography>
                                </Box>
                            </Box>
                            <Box display="flex" alignItems="center">
                                <Chip 
                                    label={`${stats?.userStats.activeUsers || 0} Active Users`}
                                    size="small"
                                    color="success"
                                />
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} md={4}>
                    <Card elevation={0} sx={{ height: '100%', backgroundColor: '#fff' }}>
                        <CardContent>
                            <Box display="flex" alignItems="center" mb={2}>
                                <Box sx={{ 
                                    p: 1.5, 
                                    borderRadius: 2,
                                    backgroundColor: 'warning.light',
                                    display: 'flex',
                                    alignItems: 'center',
                                    mr: 2
                                }}>
                                    <Coins size={24} color="#ed6c02" />
                                </Box>
                                <Box>
                                    <Typography variant="h6" fontWeight="bold">
                                        {stats?.userStats.totalTokensUsed.toLocaleString()}
                                    </Typography>
                                    <Typography color="textSecondary" variant="body2">
                                        Total Tokens Used
                                    </Typography>
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} md={4}>
                    <Card elevation={0} sx={{ height: '100%', backgroundColor: '#fff' }}>
                        <CardContent>
                            <Box display="flex" alignItems="center" mb={2}>
                                <Box sx={{ 
                                    p: 1.5, 
                                    borderRadius: 2,
                                    backgroundColor: 'info.light',
                                    display: 'flex',
                                    alignItems: 'center',
                                    mr: 2
                                }}>
                                    <Activity size={24} color="#0288d1" />
                                </Box>
                                <Box>
                                    <Typography variant="h6" fontWeight="bold">
                                        {stats?.blockchainStats.blockNumbers.length || 0}
                                    </Typography>
                                    <Typography color="textSecondary" variant="body2">
                                        Active Services
                                    </Typography>
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Error Section */}
            {renderErrorSection()}

            {/* User Usage Table with Actions */}
            <Card elevation={0} sx={{ mb: 4, backgroundColor: '#fff' }}>
                <Box p={3} pb={2} display="flex" justifyContent="space-between" alignItems="center">
                    <Typography variant="h6" fontWeight="bold">User Usage</Typography>
                    <Button
                        variant="contained"
                        startIcon={<Plus size={20} />}
                        onClick={() => {/* Add user function */}}
                    >
                        Add User
                    </Button>
                </Box>
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell sx={{ fontWeight: 600 }}>User Address</TableCell>
                                <TableCell align="right" sx={{ fontWeight: 600 }}>Remaining Tokens</TableCell>
                                <TableCell align="right" sx={{ fontWeight: 600 }}>Remaining Days</TableCell>
                                <TableCell align="right" sx={{ fontWeight: 600 }}>Token Usage</TableCell>
                                <TableCell align="right" sx={{ fontWeight: 600 }}>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {usageData.map((user) => (
                                <TableRow key={user.address} hover>
                                    <TableCell sx={{ fontFamily: 'monospace' }}>
                                        {user.address}
                                    </TableCell>
                                    <TableCell align="right">
                                        {user.remainingTokens.toLocaleString()}
                                    </TableCell>
                                    <TableCell align="right">
                                        <Chip 
                                            label={user.remainingDays}
                                            size="small"
                                            color={user.remainingDays <= 3 ? 'error' : 'default'}
                                        />
                                    </TableCell>
                                    <TableCell align="right">
                                        {user.tokenUsage.toLocaleString()}
                                    </TableCell>
                                    <TableCell align="right">
                                        <Box display="flex" justifyContent="flex-end" gap={1}>
                                            <Tooltip title="Add Tokens">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleAction('addTokens', user.address)}
                                                >
                                                    <Coins size={18} />
                                                </IconButton>
                                            </Tooltip>
                                            <Tooltip title="Extend Subscription">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleAction('extend', user.address)}
                                                >
                                                    <Clock size={18} />
                                                </IconButton>
                                            </Tooltip>
                                            <Tooltip title="Suspend User">
                                                <IconButton
                                                    size="small"
                                                    color="error"
                                                    onClick={() => handleAction('suspend', user.address)}
                                                >
                                                    <Ban size={18} />
                                                </IconButton>
                                            </Tooltip>
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Card>

            {/* Blockchain Stats */}
            <Card elevation={0} sx={{ mb: 4, backgroundColor: '#fff' }}>
                <Box p={3} pb={2}>
                    <Typography variant="h6" fontWeight="bold">Blockchain Monitoring</Typography>
                </Box>
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell sx={{ fontWeight: 600 }}>Service ID</TableCell>
                                <TableCell align="right" sx={{ fontWeight: 600 }}>Latest Block</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {stats?.blockchainStats.blockNumbers.map((block) => (
                                <TableRow key={block.id} hover>
                                    <TableCell sx={{ fontFamily: 'monospace' }}>{block.id}</TableCell>
                                    <TableCell align="right">{block.latestBlock.toLocaleString()}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Card>

            {/* Error Logs */}
            {errorLogs.length > 0 && (
                <Card elevation={0} sx={{ backgroundColor: '#fff' }}>
                    <Box p={3} pb={2}>
                        <Typography variant="h6" fontWeight="bold">Error Logs</Typography>
                    </Box>
                    <TableContainer>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell sx={{ fontWeight: 600 }}>Timestamp</TableCell>
                                    <TableCell sx={{ fontWeight: 600 }}>Error Message</TableCell>
                                    <TableCell sx={{ fontWeight: 600 }}>Service</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {errorLogs.map((log, index) => (
                                    <TableRow key={index} hover>
                                        <TableCell>{new Date(log.timestamp).toLocaleString()}</TableCell>
                                        <TableCell>
                                            <Typography color="error">{log.message}</Typography>
                                        </TableCell>
                                        <TableCell>{log.service}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Card>
            )}

            {/* Action Dialog */}
            <Dialog 
                open={actionDialog.open} 
                onClose={() => setActionDialog({ open: false, action: null })}
                maxWidth="xs"
                fullWidth
            >
                <DialogTitle>{getActionTitle()}</DialogTitle>
                <DialogContent>
                    {actionDialog.action?.type !== 'suspend' && (
                        <Box mt={2}>
                            <TextField
                                fullWidth
                                type="number"
                                label={actionDialog.action?.type === 'extend' ? 'Days' : 'Tokens'}
                                value={actionValue}
                                onChange={(e) => setActionValue(Number(e.target.value))}
                                InputProps={{ inputProps: { min: 0 } }}
                            />
                        </Box>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button 
                        onClick={() => setActionDialog({ open: false, action: null })}
                    >
                        Cancel
                    </Button>
                    <Button 
                        variant="contained" 
                        color={actionDialog.action?.type === 'suspend' ? 'error' : 'primary'}
                        onClick={handleActionConfirm}
                    >
                        Confirm
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default AdminDashboard; 