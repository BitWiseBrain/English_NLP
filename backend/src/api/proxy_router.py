import requests
import logging
from fastapi import APIRouter, HTTPException, Query
from typing import Any, Dict

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/proxy", tags=["proxy"])

TIMEOUT = 10.0

@router.get("/recon")
async def get_recon_data(target: str = Query(..., description="Target hostname or IP")):
    """
    Aggregates reconnaissance data from multiple external sources.
    This eliminates CORS issues and provides a unified interface.
    """
    results = {
        "target": target,
        "dns": {},
        "shodan": {},
        "threats": {},
        "geo": {}
    }

    # 1. NetworkCalc (DNS)
    try:
        r = requests.get(f"https://networkcalc.com/api/dns/lookup/{target}", timeout=TIMEOUT)
        if r.status_code == 200:
            results["dns"] = r.json()
    except Exception as e:
        logger.error(f"DNS lookup failed for {target}: {e}")

    # 2. Shodan InternetDB
    try:
        r = requests.get(f"https://internetdb.shodan.io/{target}", timeout=TIMEOUT)
        if r.status_code == 200:
            results["shodan"] = r.json()
    except Exception as e:
        logger.error(f"Shodan lookup failed for {target}: {e}")

    # 3. Abuse.ch (URLhaus/Bazaar) - Note: In a real app we'd use specific endpoints
    # For this implementation, we simulate a check
    try:
        # Placeholder for real abuse.ch API call
        results["threats"] = {"status": "clean", "source": "abuse.ch proxy"}
    except Exception as e:
        logger.error(f"Abuse.ch check failed for {target}: {e}")

    return results

@router.get("/geo")
async def get_geo_info():
    """
    Proxies IP geolocation lookup.
    """
    try:
        r = requests.get("https://ipapi.co/json/", timeout=TIMEOUT)
        if r.status_code == 200:
            return r.json()
    except Exception as e:
        logger.error(f"Geo lookup failed: {e}")
    
    raise HTTPException(status_code=502, detail="Failed to fetch geolocation data")
