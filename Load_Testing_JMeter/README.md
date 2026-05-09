
# Apache JMeter Load Testing Report

## Project Overview
This project contains a JMeter test plan designed to perform load testing on a public URL (`https://httpbin.org/get`). The test simulates **75 concurrent users** to evaluate the application's performance under load.

## Test Configuration

- **Tool**: Apache JMeter 5.6.3
- **Thread Group**: 75 Users
- **Ramp-up Period**: 10 seconds
- **Loop Count**: 10
- **Total Requests**: 750
- **Target URL**: `https://httpbin.org/get`
- **Protocol**: HTTPS
- **Method**: GET

## Listeners Included
- Summary Report
- Aggregate Report
- View Results Tree
- Graph Results
- HTML Dashboard Report

## How to Run the Test

### Non-GUI Mode (Recommended)
```bat
jmeter -n -t LoadTest_75Users.jmx -l results.jtl -e -o DashboardReport
```

### GUI Mode
1. Open `LoadTest_75Users.jmx` in JMeter
2. Click the green **Run** button
3. View results in the added listeners

## Test Results Summary

**Test Duration**: ~1 minute

### Key Performance Metrics
| Metric                  | Value              |
|-------------------------|--------------------|
| Total Samples           | 750                |
| Error Rate              | 0.27% (2 errors)   |
| Average Response Time   | 421.15 ms          |
| Median Response Time    | 229 ms             |
| 90th Percentile         | 871.90 ms          |
| 99th Percentile         | 1542.95 ms         |
| Max Response Time       | 19,816 ms          |
| Throughput              | 31.02 requests/sec |
| APDEX Score             | 0.896              |

**Error Details**: 2 requests failed with **502 Bad Gateway**

## Key Observations

1. **Gradual Performance Degradation**  
   The average response time steadily increased from ~400 ms to over **2200 ms** during the test. This upward trend indicates the target system starts struggling as load is sustained.

2. **Low but Critical Error Rate**  
   Only **0.27%** errors were recorded, but both were **502 Bad Gateway** errors, suggesting the server/proxy was temporarily overwhelmed.

3. **High Response Time Variability**  
   While the median response time is good (229 ms), the maximum response time reached **19.8 seconds**. This shows occasional very slow responses under load.

4. **Declining Throughput**  
   Throughput started strong but continuously declined throughout the test, confirming performance degradation under sustained concurrent users.


## Conclusion
The tested endpoint (`httpbin.org`) can handle moderate load but shows clear signs of performance degradation under 75 concurrent users. It performs well for short bursts but struggles with sustained traffic.
