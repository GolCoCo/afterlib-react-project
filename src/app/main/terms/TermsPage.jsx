import Typography from '@mui/material/Typography';
import _ from '@lodash';
import Paper from '@mui/material/Paper';
import AfterlibLogo from 'app/shared-components/AfterlibLogo';
import TermsAccordian from './TermsAccordian';
import {IconButton, styled} from '@mui/material';
import {ArrowBackIcon} from 'app/shared-components/svgs';
import {Link} from 'react-router-dom';
import StyledLinkTypography from 'app/shared-components/StyledLinkTypography';
import StyledPaper from "app/shared-components/StyledPaper";

function TermsPage() {
	const queryParams = new URLSearchParams(location.search);
	const from = queryParams.get('from');

	return (
		<div className="flex items-center justify-center">
			<div className=" flex flex-col justify-between px-12 md:px-0">
				{/* logo */}
				<div className="flex justify-center mt-40">
					<AfterlibLogo className="h-32" />
				</div>

				{/* centeral content */}
				<div className="flex flex-col justify-center w-full mt-32">
					<StyledPaper className="w-full md:w-640 p-8 md:p-20">
						<Link to={from ? '/' + from : '/sign-in'} className="w-full flex justify-start">
							<IconButton>
								<ArrowBackIcon className="w-20 h-20" />
							</IconButton>
						</Link>
						<Typography color="text.secondary" className="text-24 text-center font-extrabold">
							Terms and Conditions
						</Typography>
						<div className="flex items-baseline mt-2 font-medium">
							<Typography color="text.secondary">Last updated: Jun 03, 2023</Typography>
						</div>
						<TermsAccordian />
					</StyledPaper>
					<div className="flex justify-center mt-40">
						<Typography className="text-14">Don’t have an account yet?</Typography>
						<Link className="ml-4" to="/sign-up">
							<StyledLinkTypography className="text-14 mx-2 cursor-pointer underline font-medium hover:opacity-80" color="text.secondary">
								Sign up for free
							</StyledLinkTypography>
						</Link>
					</div>
				</div>
				{/* footer */}
				<div className="flex justify-center mb-40"></div>
			</div>
		</div>
	);
}

export default TermsPage;
