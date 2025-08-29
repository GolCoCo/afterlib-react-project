import Typography from '@mui/material/Typography';
import {useForm} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import HookTextFieldBold from 'app/shared-components/HookFormComponents/HookTextFieldBold';
import {Button, Box} from '@mui/material';
import jwtService from '../../auth/services/jwtService';
import {useSnackbar} from 'notistack';
import _ from 'lodash';
import { useNavigate} from 'react-router-dom';
import AfterlibLogo from 'app/shared-components/AfterlibLogo';
import {useEffect, useState} from 'react';
import { ArrowBackIcon } from 'app/shared-components/svgs';
import ReactCodeInput from 'react-code-input';
import { textAlign } from '@mui/system';

const props = {
    inputStyle: {
        margin:  '8px',
        width: '72px',
        borderRadius: '8px',
        fontSize: '36px',
        height: '72px',
        textAlign: 'center'
    },
    inputStyleInvalid: {
        margin:  '8px',
        width: '72px',
        borderRadius: '8px',
        fontSize: '36px',
        height: '72px',
        color: 'red',
        border: '1px solid red',
        textAlign: 'center'
    }
}

function EnterVerifCodePage() {

	const queryParams = new URLSearchParams(location.search);
	const token = queryParams.get('param');

    const verifCode = localStorage.getItem('forgot_pass_verificationCode');
    const verifToken = localStorage.getItem('forgot_pass_token');

	const [loading, setLoading] = useState(false);
    const [isValid, setIsValid] = useState(true);
    const [inputValue , setInputValue] = useState('');
	const navigate = useNavigate();

	useEffect(() => {
		if (token && token.length > 0) navigate('/reset-password/' + token);
	}, [token]);

    const onCodeChange = value => {
		// setLoading(true);
        setInputValue(value);
	};

	const onSubmit = (data) => {
		if(inputValue == verifCode){
            localStorage.removeItem('forgot_pass_verificationCode');
            localStorage.removeItem('forgot_pass_token');
            navigate('/reset-password/' + verifToken);
        }else{
            setIsValid(false);
        }
		
	};

	return (
		<div className="flex items-center justify-center">
			<Button className='bg-white absolute left-16 top-16' href="/sign-in"><ArrowBackIcon className="mr-5"></ArrowBackIcon>Return</Button>
			<div className="h-screen flex flex-col px-12 md:px-0">
				{/* logo */}
				<div className="flex justify-center">
					<AfterlibLogo />
				</div>

				{/* centeral content */}
                <Box className="w-full md:w-[610px] p-16 md:p-40 mt-[30%]">
                    <Typography color="text.secondary" className="text-24 font-extrabold">
                        Enter code or click on the link in the email
                    </Typography>
                    <div className="flex items-baseline mt-2 font-medium mb-24 w-full md:w-[400px]">
                        <Typography color="text.secondary">Check your e-mail agent and enter 6-digit verification code</Typography>
                    </div>

                    <ReactCodeInput type='text' fields={6} inputStyle={isValid ? props.inputStyle : props.inputStyleInvalid} onChange={onCodeChange} />
                    <Button
                        type="submit"
                        variant="contained"
                        color="cta"
                        className="!p-20 text-14 font-bold mb-24 mt-32"
                        fullWidth
                        onClick={onSubmit}
                    >
                        Continue
                    </Button>
                </Box>
			</div>
		</div>
	);
}

export default EnterVerifCodePage;
